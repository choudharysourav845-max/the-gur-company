import { matchedData } from "express-validator";
import Category from "../models/Category.js";
import Product from "../models/Product.js";
import { AppError } from "../middleware/AppError.js";

export const listCategories = async (req, res) => {
  const categories = await Category.find({ isActive: true })
    .select("name slug description")
    .sort({ name: 1 });
  res.json({ categories });
};

export const listAdminCategories = async (req, res) => {
  const categories = await Category.find().sort({ name: 1 });
  res.json({ categories });
};

export const createCategory = async (req, res) => {
  const data = matchedData(req, { locations: ["body"] });
  const category = await Category.create(data);
  res.status(201).json({ category });
};

export const updateCategory = async (req, res) => {
  const data = matchedData(req, { locations: ["body"] });
  if (Object.keys(data).length === 0) {
    throw new AppError("Provide at least one category field to update", 400);
  }

  const category = await Category.findByIdAndUpdate(
    req.params.id,
    { $set: data },
    { new: true, runValidators: true }
  );
  if (!category) throw new AppError("Category was not found", 404);
  res.json({ category });
};

export const deactivateCategory = async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) throw new AppError("Category was not found", 404);

  const productCount = await Product.countDocuments({
    category: category.id,
    isActive: true,
  });
  if (productCount > 0) {
    throw new AppError("Move or deactivate this category's products first", 409);
  }

  category.isActive = false;
  await category.save();
  res.status(204).end();
};
