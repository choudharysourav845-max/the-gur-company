import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: true, maxlength: 100 },
    email: { type: String, trim: true, lowercase: true, required: true, maxlength: 254 },
    subject: { type: String, trim: true, required: true, maxlength: 160 },
    message: { type: String, trim: true, required: true, maxlength: 5000 },
    status: { type: String, enum: ["new", "read", "resolved"], default: "new", index: true },
  },
  { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);
