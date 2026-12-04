import mongoose from "mongoose";

const shippingAddressSchema = new mongoose.Schema(
  {
    recipient: { type: String, trim: true, required: true, maxlength: 100 },
    email: { type: String, trim: true, lowercase: true, required: true, maxlength: 254 },
    phone: { type: String, trim: true, required: true, maxlength: 24 },
    street: { type: String, trim: true, required: true, maxlength: 200 },
    apartment: { type: String, trim: true, maxlength: 200, default: "" },
    city: { type: String, trim: true, required: true, maxlength: 100 },
    state: { type: String, trim: true, required: true, maxlength: 100 },
    postalCode: { type: String, trim: true, required: true, maxlength: 12 },
    country: { type: String, trim: true, default: "India", maxlength: 80 },
  },
  { _id: false }
);

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    name: { type: String, trim: true, required: true, maxlength: 160 },
    sku: { type: String, trim: true, required: true, maxlength: 80 },
    image: { type: String, trim: true, maxlength: 2048, default: "" },
    unitPrice: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1, max: 99 },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    items: { type: [orderItemSchema], required: true, validate: (items) => items.length > 0 },
    shippingAddress: { type: shippingAddressSchema, required: true },
    notes: { type: String, trim: true, maxlength: 1000, default: "" },
    subtotal: { type: Number, required: true, min: 0 },
    shippingAmount: { type: Number, required: true, min: 0 },
    discountAmount: { type: Number, required: true, min: 0, default: 0 },
    totalAmount: { type: Number, required: true, min: 0 },
    paymentMethod: { type: String, enum: ["cod", "razorpay"], required: true },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
      index: true,
    },
    paymentGatewayOrderId: { type: String, trim: true, default: "" },
    paymentId: { type: String, trim: true, default: "" },
    status: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
      index: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
