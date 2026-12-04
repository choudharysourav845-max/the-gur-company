import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import mongoose from "mongoose";
import Razorpay from "razorpay";
import { matchedData } from "express-validator";
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { AppError } from "../middleware/AppError.js";

export const calculateShipping = (subtotal, config) =>
  subtotal >= config.freeShippingThreshold ? 0 : config.shippingFee;

const serializeOrder = (order) => ({
  id: order.id,
  orderNumber: order.orderNumber,
  items: order.items,
  shippingAddress: order.shippingAddress,
  notes: order.notes,
  subtotal: order.subtotal,
  shippingAmount: order.shippingAmount,
  discountAmount: order.discountAmount,
  totalAmount: order.totalAmount,
  paymentMethod: order.paymentMethod,
  paymentStatus: order.paymentStatus,
  status: order.status,
  createdAt: order.createdAt,
});

export const razorpayIsConfigured = (config) =>
  Boolean(
    /^rzp_test_[A-Za-z0-9]+$/.test(config.razorpayKeyId || "") &&
      config.razorpayKeySecret?.trim()
  );

const makeOrderNumber = () =>
  `TGC-${Date.now()}-${randomBytes(4).toString("hex").toUpperCase()}`;

const restoreOrderInventory = async (order, restoreCart = false) => {
  const session = await mongoose.startSession();
  try {
    await session.withTransaction(async () => {
      for (const item of order.items) {
        const change =
          order.paymentMethod === "razorpay" && order.paymentStatus !== "paid"
            ? { $inc: { reservedStock: -item.quantity } }
            : { $inc: { stock: item.quantity } };
        const filter =
          order.paymentMethod === "razorpay" && order.paymentStatus !== "paid"
            ? { _id: item.product, reservedStock: { $gte: item.quantity } }
            : { _id: item.product };
        const result = await Product.updateOne(filter, change, { session });
        if (result.matchedCount !== 1) {
          throw new AppError("Inventory could not be restored; contact support", 500);
        }
      }

      order.status = "cancelled";
      if (order.paymentMethod === "razorpay") order.paymentStatus = "failed";
      await order.save({ session });

      if (restoreCart) {
        let cart = await Cart.findOne({ user: order.user }).session(session);
        if (!cart) cart = new Cart({ user: order.user, items: [] });
        for (const item of order.items) {
          const currentItem = cart.items.find(
            (cartItem) => cartItem.product.toString() === item.product.toString()
          );
          if (currentItem) {
            currentItem.quantity = Math.min(99, currentItem.quantity + item.quantity);
          } else {
            cart.items.push({ product: item.product, quantity: item.quantity });
          }
        }
        await cart.save({ session });
      }
    });
  } finally {
    await session.endSession();
  }
};

export const calculateDiscount = (subtotal, couponCode, config) => {
  if (!couponCode) return 0;

  if (
    !config.checkoutCouponCode ||
    couponCode.trim().toUpperCase() !== config.checkoutCouponCode
  ) {
    throw new AppError("Coupon code is invalid or unavailable", 400);
  }

  return Math.floor((subtotal * config.checkoutCouponPercent) / 100);
};

const createQuote = (lines, couponCode, config) => {
  const items = lines.map(({ product, quantity }) => ({
    productId: product.id,
    name: product.name,
    sku: product.sku,
    image: product.images[0]?.url || "",
    unitPrice: product.price,
    quantity,
    lineTotal: product.price * quantity,
  }));
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const shippingAmount = calculateShipping(subtotal, config);
  const discountAmount = calculateDiscount(subtotal, couponCode, config);

  return {
    items,
    subtotal,
    shippingAmount,
    discountAmount,
    totalAmount: subtotal + shippingAmount - discountAmount,
  };
};

const resolveCheckoutLines = async (items, session) => {
  const requested = new Map();
  for (const item of items) {
    const productId = String(item.productId);
    const quantity = (requested.get(productId) || 0) + item.quantity;
    if (quantity > 99) {
      throw new AppError("A product quantity cannot exceed 99", 400);
    }
    requested.set(productId, quantity);
  }

  const productQuery = Product.find({
    _id: { $in: [...requested.keys()] },
    isActive: true,
  });
  if (session) productQuery.session(session);
  const products = await productQuery;
  const productsById = new Map(products.map((product) => [product.id, product]));

  if (productsById.size !== requested.size) {
    throw new AppError("A product in your cart is no longer available", 409);
  }

  return [...requested.entries()].map(([productId, quantity]) => {
    const product = productsById.get(productId);
    if (product.stock - (product.reservedStock || 0) < quantity) {
      throw new AppError(`${product.name} does not have enough stock`, 409);
    }
    return { product, quantity };
  });
};

const resolveCartLines = async (userId, session) => {
  const cartQuery = Cart.findOne({ user: userId }).populate("items.product");
  if (session) cartQuery.session(session);
  const cart = await cartQuery;
  if (!cart || cart.items.length === 0) {
    throw new AppError("Your cart is empty", 400);
  }

  return cart.items.map((item) => {
    if (!item.product || !item.product.isActive) {
      throw new AppError("A product in your cart is no longer available", 409);
    }
    return { product: item.product, quantity: item.quantity };
  });
};

export const quoteOrder = async (req, res) => {
  const data = matchedData(req, { locations: ["body"] });
  const lines = await resolveCheckoutLines(data.items);
  res.json({ quote: createQuote(lines, data.couponCode, req.app.locals.config) });
};

export const createOrder = async (req, res) => {
  const data = matchedData(req, { locations: ["body"] });
  const config = req.app.locals.config;
  if (data.paymentMethod === "razorpay" && !razorpayIsConfigured(config)) {
    throw new AppError("Online payment is not configured on this server", 503);
  }

  const usesCheckoutItems = Array.isArray(data.items);
  const session = await mongoose.startSession();
  let order;
  try {
    await session.withTransaction(async () => {
      const lines = usesCheckoutItems
        ? await resolveCheckoutLines(data.items, session)
        : await resolveCartLines(req.user.id, session);
      const quote = createQuote(lines, data.couponCode, config);
      const orderItems = lines.map(({ product, quantity }) => ({
        product: product.id,
        name: product.name,
        sku: product.sku,
        image: product.images[0]?.url || "",
        unitPrice: product.price,
        quantity,
      }));

      for (const { product, quantity } of lines) {
        const availableStock = {
          $expr: {
            $gte: [
              { $subtract: ["$stock", { $ifNull: ["$reservedStock", 0] }] },
              quantity,
            ],
          },
        };
        const update =
          data.paymentMethod === "cod"
            ? { $inc: { stock: -quantity } }
            : { $inc: { reservedStock: quantity } };
        const result = await Product.updateOne(
          { _id: product.id, isActive: true, ...availableStock },
          update,
          { session }
        );
        if (result.matchedCount !== 1) {
          throw new AppError(`${product.name} does not have enough stock`, 409);
        }
      }

      const [createdOrder] = await Order.create(
        [
          {
            orderNumber: makeOrderNumber(),
            user: req.user.id,
            items: orderItems,
            shippingAddress: data.shippingAddress,
            notes: data.notes || "",
            subtotal: quote.subtotal,
            shippingAmount: quote.shippingAmount,
            discountAmount: quote.discountAmount,
            totalAmount: quote.totalAmount,
            paymentMethod: data.paymentMethod,
          },
        ],
        { session }
      );
      if (!usesCheckoutItems) {
        await Cart.deleteOne({ user: req.user.id }, { session });
      }
      order = createdOrder;
    });
  } finally {
    await session.endSession();
  }

  if (data.paymentMethod === "cod") {
    res.status(201).json({ order: serializeOrder(order) });
    return;
  }

  const razorpay = new Razorpay({
    key_id: config.razorpayKeyId,
    key_secret: config.razorpayKeySecret,
  });
  let gatewayOrder;
  try {
    gatewayOrder = await razorpay.orders.create({
      amount: order.totalAmount * 100,
      currency: "INR",
      receipt: order.orderNumber,
    });
  } catch {
    await restoreOrderInventory(order, !usesCheckoutItems);
    throw new AppError("Online payment could not be started; no payment was taken", 503);
  }

  order.paymentGatewayOrderId = gatewayOrder.id;
  await order.save();
  res.status(201).json({
    order: serializeOrder(order),
    payment: {
      provider: "razorpay",
      keyId: config.razorpayKeyId,
      gatewayOrderId: gatewayOrder.id,
      amount: gatewayOrder.amount,
      currency: gatewayOrder.currency,
    },
  });
};

export const listMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user.id })
    .sort({ createdAt: -1 })
    .limit(100);
  res.json({ orders: orders.map(serializeOrder) });
};

export const getMyOrder = async (req, res) => {
  const order = await Order.findOne({
    orderNumber: req.params.orderNumber,
    user: req.user.id,
  });
  if (!order) throw new AppError("Order was not found", 404);
  res.json({ order: serializeOrder(order) });
};

export const cancelMyOrder = async (req, res) => {
  const session = await mongoose.startSession();
  let order;
  try {
    await session.withTransaction(async () => {
      order = await Order.findOne({
        orderNumber: req.params.orderNumber,
        user: req.user.id,
      }).session(session);
      if (!order) throw new AppError("Order was not found", 404);
      if (order.status !== "pending" || order.paymentStatus === "paid") {
        throw new AppError("This order can no longer be cancelled", 409);
      }

      for (const item of order.items) {
        const razorpayPending =
          order.paymentMethod === "razorpay" && order.paymentStatus === "pending";
        const update = razorpayPending
          ? { $inc: { reservedStock: -item.quantity } }
          : { $inc: { stock: item.quantity } };
        const filter = razorpayPending
          ? { _id: item.product, reservedStock: { $gte: item.quantity } }
          : { _id: item.product };
        const result = await Product.updateOne(filter, update, { session });
        if (result.matchedCount !== 1) {
          throw new AppError("Inventory could not be restored; contact support", 500);
        }
      }

      order.status = "cancelled";
      if (order.paymentMethod === "razorpay") order.paymentStatus = "failed";
      await order.save({ session });
    });
  } finally {
    await session.endSession();
  }
  res.json({ order: serializeOrder(order) });
};

export const getPaymentConfiguration = (req, res) => {
  const config = req.app.locals.config;
  res.json({
    razorpayEnabled: razorpayIsConfigured(config),
    razorpayKeyId: razorpayIsConfigured(config) ? config.razorpayKeyId : null,
    shippingFee: config.shippingFee,
    freeShippingThreshold: config.freeShippingThreshold,
    couponEnabled: Boolean(
      config.checkoutCouponCode && config.checkoutCouponPercent > 0
    ),
  });
};

export const verifyRazorpayPayment = async (req, res) => {
  const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = matchedData(req, {
    locations: ["body"],
  });
  const config = req.app.locals.config;
  if (!razorpayIsConfigured(config)) {
    throw new AppError("Online payment is not configured on this server", 503);
  }

  const expectedSignature = createHmac("sha256", config.razorpayKeySecret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest();
  const suppliedSignature = /^[a-f0-9]{64}$/i.test(razorpaySignature)
    ? Buffer.from(razorpaySignature, "hex")
    : Buffer.alloc(0);
  if (
    suppliedSignature.length !== expectedSignature.length ||
    !timingSafeEqual(expectedSignature, suppliedSignature)
  ) {
    throw new AppError("Payment verification failed", 400);
  }

  const order = await Order.findOne({
    paymentGatewayOrderId: razorpayOrderId,
    user: req.user.id,
    paymentMethod: "razorpay",
    paymentStatus: "pending",
    status: "pending",
  });
  if (!order) throw new AppError("Pending payment order was not found", 404);

  let payment;
  try {
    const razorpay = new Razorpay({
      key_id: config.razorpayKeyId,
      key_secret: config.razorpayKeySecret,
    });
    payment = await razorpay.payments.fetch(razorpayPaymentId);
  } catch {
    throw new AppError("Payment could not be verified with the gateway", 502);
  }

  if (
    payment.order_id !== razorpayOrderId ||
    payment.amount !== order.totalAmount * 100 ||
    payment.currency !== "INR" ||
    payment.status !== "captured"
  ) {
    throw new AppError("Gateway payment details do not match this order", 400);
  }

  const session = await mongoose.startSession();
  try {
    await session.withTransaction(async () => {
      const pendingOrder = await Order.findOne({
        _id: order.id,
        paymentStatus: "pending",
        status: "pending",
      }).session(session);
      if (!pendingOrder) throw new AppError("Order payment is already finalized", 409);

      for (const item of pendingOrder.items) {
        const result = await Product.updateOne(
          {
            _id: item.product,
            stock: { $gte: item.quantity },
            reservedStock: { $gte: item.quantity },
          },
          { $inc: { stock: -item.quantity, reservedStock: -item.quantity } },
          { session }
        );
        if (result.matchedCount !== 1) {
          throw new AppError("Reserved inventory could not be finalized", 409);
        }
      }

      pendingOrder.paymentId = razorpayPaymentId;
      pendingOrder.paymentStatus = "paid";
      pendingOrder.status = "processing";
      await pendingOrder.save({ session });
      order.paymentId = pendingOrder.paymentId;
      order.paymentStatus = pendingOrder.paymentStatus;
      order.status = pendingOrder.status;
    });
  } finally {
    await session.endSession();
  }

  res.json({ order: serializeOrder(order) });
};

export const listAdminOrders = async (req, res) => {
  const filter = {};
  if (req.query.status) {
    const allowed = ["pending", "processing", "shipped", "delivered", "cancelled"];
    if (!allowed.includes(req.query.status)) {
      throw new AppError("Order status filter is invalid", 400);
    }
    filter.status = req.query.status;
  }
  const orders = await Order.find(filter)
    .populate("user", "name email")
    .sort({ createdAt: -1 })
    .limit(200);
  res.json({
    orders: orders.map((order) => ({
      ...serializeOrder(order),
      user: order.user
        ? { id: order.user.id, name: order.user.name, email: order.user.email }
        : null,
    })),
  });
};

const allowedStatusTransitions = {
  pending: ["processing", "cancelled"],
  processing: ["shipped", "cancelled"],
  shipped: ["delivered"],
  delivered: [],
  cancelled: [],
};

export const updateOrderStatus = async (req, res) => {
  const { status } = matchedData(req, { locations: ["body"] });
  const order = await Order.findById(req.params.id);
  if (!order) throw new AppError("Order was not found", 404);
  if (!allowedStatusTransitions[order.status].includes(status)) {
    throw new AppError("This order status transition is not allowed", 409);
  }

  if (status === "cancelled") {
    if (order.paymentStatus === "paid") {
      throw new AppError("Refund the captured payment before cancelling this order", 409);
    }
    await restoreOrderInventory(order);
    const refreshedOrder = await Order.findById(order.id);
    res.json({ order: serializeOrder(refreshedOrder) });
    return;
  }

  order.status = status;
  await order.save();
  res.json({ order: serializeOrder(order) });
};
