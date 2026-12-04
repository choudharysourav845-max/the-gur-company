import bcrypt from "bcrypt";
import mongoose from "mongoose";

const addressSchema = new mongoose.Schema(
  {
    label: { type: String, trim: true, maxlength: 40, default: "Home" },
    recipient: { type: String, trim: true, required: true, maxlength: 100 },
    phone: { type: String, trim: true, required: true, maxlength: 24 },
    street: { type: String, trim: true, required: true, maxlength: 200 },
    apartment: { type: String, trim: true, maxlength: 200, default: "" },
    city: { type: String, trim: true, required: true, maxlength: 100 },
    state: { type: String, trim: true, required: true, maxlength: 100 },
    postalCode: { type: String, trim: true, required: true, maxlength: 12 },
    country: { type: String, trim: true, default: "India", maxlength: 80 },
  },
  { timestamps: true }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: true, maxlength: 100 },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
      unique: true,
      maxlength: 254,
    },
    password: { type: String, required: true, select: false, minlength: 12 },
    phone: { type: String, trim: true, maxlength: 24, default: "" },
    role: { type: String, enum: ["customer", "admin"], default: "customer" },
    addresses: { type: [addressSchema], default: [] },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

userSchema.pre("save", async function hashModifiedPassword() {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

export default mongoose.model("User", userSchema);
