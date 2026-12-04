import mongoose from "mongoose";
import { getConfig } from "../config/env.js";
import { connectDatabase } from "../config/database.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

const categories = [
  { name: "Jaggery Powder", slug: "jaggery-powder" },
  { name: "Jaggery Cubes", slug: "jaggery-cubes" },
  { name: "Jaggery Syrup", slug: "jaggery-syrup" },
  { name: "Jaggery Block", slug: "jaggery-block" },
];

const products = [
  {
    name: "Pure Jaggery Powder",
    slug: "pure-jaggery-powder",
    sku: "TGC-POWDER-001",
    description: "Natural jaggery powder made from sugarcane.",
    category: "jaggery-powder",
    price: 199,
    image: "/products/powder.jpg",
  },
  {
    name: "Organic Jaggery Cubes",
    slug: "organic-jaggery-cubes",
    sku: "TGC-CUBES-001",
    description: "Hand-cut jaggery cubes for your everyday chai ritual.",
    category: "jaggery-cubes",
    price: 249,
    image: "/products/cubes.jpg",
  },
  {
    name: "Golden Jaggery Syrup",
    slug: "golden-jaggery-syrup",
    sku: "TGC-SYRUP-001",
    description: "Smooth jaggery syrup for everyday use.",
    category: "jaggery-syrup",
    price: 299,
    image: "/products/syrup.png",
  },
  {
    name: "Natural Jaggery Block",
    slug: "natural-jaggery-block",
    sku: "TGC-BLOCK-001",
    description: "Traditional jaggery block made from sugarcane.",
    category: "jaggery-block",
    price: 149,
    image: "/products/block.jpg",
  },
];

const run = async () => {
  const config = getConfig();
  await connectDatabase(config.mongoUri);

  try {
    const categoryIds = new Map();
    for (const category of categories) {
      const saved = await Category.findOneAndUpdate(
        { slug: category.slug },
        { $set: category },
        { new: true, upsert: true, runValidators: true }
      );
      categoryIds.set(category.slug, saved._id);
    }

    for (const product of products) {
      const { category, image, ...details } = product;
      await Product.updateOne(
        { slug: product.slug },
        {
          $set: {
            ...details,
            category: categoryIds.get(category),
            images: [{ url: image, alt: product.name }],
            tags: [category],
            isActive: true,
          },
          $setOnInsert: { stock: 0, reservedStock: 0 },
        },
        { upsert: true, runValidators: true }
      );
    }

    console.info("Catalog seed completed.");
  } finally {
    await mongoose.disconnect();
  }
};

run().catch(() => {
  console.error("Catalog seed failed. Check backend/.env and MongoDB connectivity.");
  process.exitCode = 1;
});
