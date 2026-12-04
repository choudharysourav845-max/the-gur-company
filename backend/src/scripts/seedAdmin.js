import mongoose from "mongoose";
import { connectDatabase } from "../config/database.js";
import { getConfig } from "../config/env.js";
import User from "../models/User.js";

const run = async () => {
  const config = getConfig();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "Store Administrator";

  if (!email || email.startsWith("REPLACE_WITH_")) {
    throw new Error("Set ADMIN_EMAIL in backend/.env before running the admin seed");
  }
  if (
    !password ||
    password.startsWith("REPLACE_WITH_") ||
    password.length < 12 ||
    !/[a-z]/.test(password) ||
    !/[A-Z]/.test(password) ||
    !/[0-9]/.test(password) ||
    !/[^A-Za-z0-9]/.test(password)
  ) {
    throw new Error("Set a strong ADMIN_PASSWORD in backend/.env before running the admin seed");
  }

  await connectDatabase(config.mongoUri);
  try {
    const user = await User.findOne({ email }).select("+password");
    if (user) {
      user.role = "admin";
      user.isActive = true;
      await user.save();
      console.info("Existing account was granted administrator access.");
    } else {
      await User.create({ name, email, password, role: "admin" });
      console.info("Administrator account was created.");
    }
  } finally {
    await mongoose.disconnect();
  }
};

run().catch((error) => {
  console.error(error.message.startsWith("Set ")
    ? error.message
    : "Administrator seed failed. Check backend/.env and MongoDB connectivity.");
  process.exitCode = 1;
});
