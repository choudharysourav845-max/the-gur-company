import { matchedData } from "express-validator";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Review from "../models/Review.js";
import { AppError } from "../middleware/AppError.js";

const serializeReview = (review) => ({
  id: review.id,
  rating: review.rating,
  title: review.title,
  body: review.body,
  verifiedPurchase: review.verifiedPurchase,
  status: review.status,
  createdAt: review.createdAt,
  customer: review.user ? { id: review.user.id, name: review.user.name } : null,
  product: review.product
    ? { id: review.product.id, name: review.product.name, slug: review.product.slug }
    : null,
});

export const listApprovedReviews = async (req, res) => {
  const filter = { status: "approved" };
  if (req.query.product) {
    const product = await Product.findOne({
      slug: String(req.query.product).slice(0, 100),
      isActive: true,
    }).select("_id");
    if (!product) throw new AppError("Product was not found", 404);
    filter.product = product.id;
  }

  const reviews = await Review.find(filter)
    .populate("user", "name")
    .populate("product", "name slug")
    .sort({ createdAt: -1 })
    .limit(100);
  res.json({ reviews: reviews.map(serializeReview) });
};

export const createReview = async (req, res) => {
  const { rating, title, body } = matchedData(req, { locations: ["body"] });
  const product = await Product.findOne({
    _id: req.params.productId,
    isActive: true,
  });
  if (!product) throw new AppError("Product was not found", 404);

  const hasPurchased = await Order.exists({
    user: req.user.id,
    status: { $in: ["processing", "shipped", "delivered"] },
    "items.product": product.id,
  });
  if (!hasPurchased) {
    throw new AppError("A completed purchase is required to review this product", 403);
  }

  const review = await Review.create({
    user: req.user.id,
    product: product.id,
    rating,
    title,
    body,
    verifiedPurchase: true,
    status: "pending",
  });
  res.status(201).json({
    message: "Your verified-purchase review was submitted for moderation.",
    review: serializeReview({
      ...review.toObject(),
      user: req.user,
      product,
    }),
  });
};

export const listAdminReviews = async (req, res) => {
  const filter = {};
  if (req.query.status) {
    const statuses = ["pending", "approved", "rejected"];
    if (!statuses.includes(req.query.status)) {
      throw new AppError("Review status filter is invalid", 400);
    }
    filter.status = req.query.status;
  }

  const reviews = await Review.find(filter)
    .populate("user", "name email")
    .populate("product", "name slug")
    .sort({ createdAt: -1 })
    .limit(300);
  res.json({ reviews: reviews.map(serializeReview) });
};

export const moderateReview = async (req, res) => {
  const { status } = matchedData(req, { locations: ["body"] });
  const review = await Review.findByIdAndUpdate(
    req.params.id,
    { $set: { status } },
    { new: true, runValidators: true }
  )
    .populate("user", "name")
    .populate("product", "name slug");
  if (!review) throw new AppError("Review was not found", 404);
  res.json({ review: serializeReview(review) });
};
