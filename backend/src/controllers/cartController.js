import { matchedData } from "express-validator";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import { AppError } from "../middleware/AppError.js";

const serializeCart = (cart) => {
  const items = (cart?.items || [])
    .filter((item) => item.product)
    .map((item) => ({
      product: {
        id: item.product.id,
        name: item.product.name,
        slug: item.product.slug,
        sku: item.product.sku,
        price: item.product.price,
        stock: item.product.stock,
        image: item.product.images[0]?.url || "",
      },
      quantity: item.quantity,
      lineTotal: item.product.price * item.quantity,
    }));

  return {
    items,
    subtotal: items.reduce((sum, item) => sum + item.lineTotal, 0),
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
  };
};

const getAvailableStock = (product) =>
  Math.max(0, product.stock - (product.reservedStock || 0));

export const getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate("items.product");
  res.json({ cart: serializeCart(cart) });
};

export const addCartItem = async (req, res) => {
  const { productId, quantity = 1 } = matchedData(req, { locations: ["body"] });
  const product = await Product.findOne({ _id: productId, isActive: true });
  if (!product) throw new AppError("Product is unavailable", 404);

  let cart = await Cart.findOne({ user: req.user.id });
  if (!cart) cart = new Cart({ user: req.user.id, items: [] });

  const currentItem = cart.items.find((item) => item.product.toString() === productId);
  const nextQuantity = (currentItem?.quantity || 0) + quantity;
  if (nextQuantity > getAvailableStock(product) || nextQuantity > 99) {
    throw new AppError("Requested quantity is not available in stock", 409);
  }

  if (currentItem) {
    currentItem.quantity = nextQuantity;
  } else {
    cart.items.push({ product: product.id, quantity });
  }

  await cart.save();
  await cart.populate("items.product");
  res.status(200).json({ cart: serializeCart(cart) });
};

export const updateCartItem = async (req, res) => {
  const { quantity } = matchedData(req, { locations: ["body"] });
  const product = await Product.findOne({
    _id: req.params.productId,
    isActive: true,
  });
  if (!product) throw new AppError("Product is unavailable", 404);

  const cart = await Cart.findOne({ user: req.user.id });
  if (!cart) throw new AppError("Cart was not found", 404);

  const item = cart.items.find(
    (cartItem) => cartItem.product.toString() === product.id
  );
  if (!item) throw new AppError("Cart item was not found", 404);
  if (quantity > getAvailableStock(product)) {
    throw new AppError("Requested quantity is not available in stock", 409);
  }

  item.quantity = quantity;
  await cart.save();
  await cart.populate("items.product");
  res.json({ cart: serializeCart(cart) });
};

export const removeCartItem = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id });
  if (!cart) throw new AppError("Cart was not found", 404);

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== req.params.productId
  );
  await cart.save();
  await cart.populate("items.product");
  res.json({ cart: serializeCart(cart) });
};
