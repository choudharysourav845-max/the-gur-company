import { matchedData } from "express-validator";
import Category from "../models/Category.js";
import Product from "../models/Product.js";
import { AppError } from "../middleware/AppError.js";

const serializeProduct = (product) => ({
  id: product.id,
  name: product.name,
  slug: product.slug,
  sku: product.sku,
  description: product.description,
  category: product.category,
  price: product.price,
  stock: product.stock,
  images: product.images,
  image: product.images[0]?.url || "",
  tags: product.tags,
  isActive: product.isActive,
});

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const parseBoundedInteger = (value, fallback, maximum) => {
  if (value === undefined) return fallback;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1) {
    throw new AppError("Pagination values must be positive integers", 400);
  }
  return Math.min(parsed, maximum);
};

const findCategory = async (slug) => {
  if (!slug) return null;
  const category = await Category.findOne({ slug, isActive: true }).select("_id");
  if (!category) throw new AppError("Category was not found", 404);
  return category._id;
};

export const listProducts = async (req, res) => {
  const page = parseBoundedInteger(req.query.page, 1, 100000);
  const limit = parseBoundedInteger(req.query.limit, 12, 50);
  const filters = { isActive: true };
  const search = typeof req.query.q === "string" ? req.query.q.trim().slice(0, 100) : "";

  if (search) {
    const safeSearch = escapeRegex(search);
    filters.$or = [
      { name: { $regex: safeSearch, $options: "i" } },
      { description: { $regex: safeSearch, $options: "i" } },
      { tags: { $regex: safeSearch, $options: "i" } },
    ];
  }
  if (req.query.category) {
    filters.category = await findCategory(String(req.query.category).slice(0, 80));
  }

  const minPrice = req.query.minPrice === undefined ? undefined : Number(req.query.minPrice);
  const maxPrice = req.query.maxPrice === undefined ? undefined : Number(req.query.maxPrice);
  if (
    (minPrice !== undefined && (!Number.isFinite(minPrice) || minPrice < 0)) ||
    (maxPrice !== undefined && (!Number.isFinite(maxPrice) || maxPrice < 0)) ||
    (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice)
  ) {
    throw new AppError("Price filters are invalid", 400);
  }
  if (minPrice !== undefined || maxPrice !== undefined) {
    filters.price = {};
    if (minPrice !== undefined) filters.price.$gte = minPrice;
    if (maxPrice !== undefined) filters.price.$lte = maxPrice;
  }

  const sortOptions = {
    newest: { createdAt: -1 },
    price_asc: { price: 1, _id: 1 },
    price_desc: { price: -1, _id: 1 },
    name_asc: { name: 1, _id: 1 },
  };
  const sortKey = req.query.sort || "newest";
  if (!Object.hasOwn(sortOptions, sortKey)) {
    throw new AppError("Sort option is invalid", 400);
  }

  const [products, total] = await Promise.all([
    Product.find(filters)
      .populate("category", "name slug")
      .sort(sortOptions[sortKey])
      .skip((page - 1) * limit)
      .limit(limit),
    Product.countDocuments(filters),
  ]);

  res.json({
    products: products.map(serializeProduct),
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
};

export const getProduct = async (req, res) => {
  const product = await Product.findOne({
    slug: req.params.slug,
    isActive: true,
  }).populate("category", "name slug");
  if (!product) throw new AppError("Product was not found", 404);
  res.json({ product: serializeProduct(product) });
};

export const listAdminProducts = async (req, res) => {
  const products = await Product.find()
    .populate("category", "name slug")
    .sort({ createdAt: -1 })
    .limit(500);
  res.json({ products: products.map(serializeProduct) });
};

export const createProduct = async (req, res) => {
  const data = matchedData(req, { locations: ["body"] });
  const category = await Category.findById(data.category);
  if (!category || !category.isActive) {
    throw new AppError("An active category is required", 400);
  }

  const product = await Product.create({ ...data, category: category.id });
  await product.populate("category", "name slug");
  res.status(201).json({ product: serializeProduct(product) });
};

export const updateProduct = async (req, res) => {
  const data = matchedData(req, { locations: ["body"] });
  if (data.category) {
    const category = await Category.findById(data.category);
    if (!category || !category.isActive) {
      throw new AppError("An active category is required", 400);
    }
  }

  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { $set: data },
    { new: true, runValidators: true }
  ).populate("category", "name slug");
  if (!product) throw new AppError("Product was not found", 404);
  res.json({ product: serializeProduct(product) });
};

export const deactivateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { $set: { isActive: false } },
    { new: true }
  );
  if (!product) throw new AppError("Product was not found", 404);
  res.status(204).end();
};

export const imageUrlIsAllowed = (value) => {
  if (typeof value !== "string") return false;
  if (/^\/products\/[A-Za-z0-9._-]+$/.test(value)) return true;

  try {
    const url = new URL(value);
    return url.protocol === "https:";
  } catch {
    return false;
  }
};
