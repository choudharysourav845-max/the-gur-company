import mongoose from "mongoose";

const productImageSchema = new mongoose.Schema(
  {
    url: { type: String, trim: true, required: true, maxlength: 2048 },
    alt: { type: String, trim: true, maxlength: 160, default: "" },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: true, maxlength: 160 },
    slug: { type: String, trim: true, lowercase: true, required: true, unique: true },
    sku: { type: String, trim: true, uppercase: true, required: true, unique: true },
    description: { type: String, trim: true, required: true, maxlength: 5000 },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
      index: true,
    },
    price: { type: Number, required: true, min: 0, validate: Number.isFinite },
    stock: { type: Number, required: true, min: 0, validate: Number.isInteger, default: 0 },
    reservedStock: { type: Number, required: true, min: 0, validate: Number.isInteger, default: 0 },
    images: { type: [productImageSchema], default: [] },
    tags: [{ type: String, trim: true, lowercase: true, maxlength: 40 }],
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

productSchema.index({ name: "text", description: "text", tags: "text" });

export default mongoose.model("Product", productSchema);
