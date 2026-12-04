import { matchedData } from "express-validator";
import Contact from "../models/Contact.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Review from "../models/Review.js";
import User from "../models/User.js";
import { AppError } from "../middleware/AppError.js";

export const getDashboard = async (req, res) => {
  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);
  monthStart.setMonth(monthStart.getMonth() - 5);

  const [customers, products, orders, recentOrders, sales, enquiries, pendingReviews] =
    await Promise.all([
      User.countDocuments({ role: "customer" }),
      Product.countDocuments({ isActive: true }),
      Order.countDocuments(),
      Order.find()
        .populate("user", "name email")
        .sort({ createdAt: -1 })
        .limit(8),
      Order.aggregate([
        {
          $match: {
            createdAt: { $gte: monthStart },
            status: { $ne: "cancelled" },
            $or: [
              { paymentStatus: "paid" },
              { paymentMethod: "cod", status: "delivered" },
            ],
          },
        },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } },
            amount: { $sum: "$totalAmount" },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),
      Contact.countDocuments({ status: "new" }),
      Review.countDocuments({ status: "pending" }),
    ]);

  const salesTotal = sales.reduce((sum, month) => sum + month.amount, 0);
  res.json({
    totals: {
      customers,
      products,
      orders,
      sales: salesTotal,
      newEnquiries: enquiries,
      pendingReviews,
    },
    salesOverview: sales.map((month) => ({
      month: month._id,
      amount: month.amount,
      orders: month.count,
    })),
    recentOrders: recentOrders.map((order) => ({
      id: order.id,
      orderNumber: order.orderNumber,
      customer: order.user ? order.user.name : "Deleted customer",
      totalAmount: order.totalAmount,
      paymentStatus: order.paymentStatus,
      status: order.status,
      createdAt: order.createdAt,
    })),
  });
};

export const listCustomers = async (req, res) => {
  const page = Math.max(1, Math.min(Number.parseInt(req.query.page, 10) || 1, 10000));
  const limit = Math.max(1, Math.min(Number.parseInt(req.query.limit, 10) || 25, 100));
  const [customers, total] = await Promise.all([
    User.find({ role: "customer" })
      .select("name email phone isActive createdAt")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    User.countDocuments({ role: "customer" }),
  ]);
  res.json({ customers, pagination: { page, limit, total } });
};

export const updateCustomerStatus = async (req, res) => {
  const { isActive } = matchedData(req, { locations: ["body"] });
  if (req.params.id === req.user.id && !isActive) {
    throw new AppError("You cannot deactivate your own account", 400);
  }

  const customer = await User.findOneAndUpdate(
    { _id: req.params.id, role: "customer" },
    { $set: { isActive } },
    { new: true, runValidators: true }
  ).select("name email phone isActive createdAt");
  if (!customer) throw new AppError("Customer was not found", 404);
  res.json({ customer });
};
