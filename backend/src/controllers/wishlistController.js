import { matchedData } from "express-validator";
import Product from "../models/Product.js";
import Wishlist from "../models/Wishlist.js";
import { AppError } from "../middleware/AppError.js";

const serializeProduct = (product) => ({
  id: product.id,
  name: product.name,
  slug: product.slug,
  price: product.price,
  image: product.images[0]?.url || "",
  stock: product.stock,
});

export const getWishlist = async (req, res) => {
  const wishlist = await Wishlist.findOne({ user: req.user.id }).populate({
    path: "products",
    match: { isActive: true },
  });
  res.json({
    products: (wishlist?.products || []).filter(Boolean).map(serializeProduct),
  });
};

export const addWishlistItem = async (req, res) => {
  const { productId } = matchedData(req, { locations: ["body"] });
  const product = await Product.findOne({ _id: productId, isActive: true });
  if (!product) throw new AppError("Product was not found", 404);

  await Wishlist.findOneAndUpdate(
    { user: req.user.id },
    { $addToSet: { products: product.id } },
    { upsert: true, new: true, runValidators: true }
  );
  res.status(200).json({ product: serializeProduct(product) });
};

export const removeWishlistItem = async (req, res) => {
  await Wishlist.findOneAndUpdate(
    { user: req.user.id },
    { $pull: { products: req.params.productId } },
    { new: true }
  );
  res.status(204).end();
};
