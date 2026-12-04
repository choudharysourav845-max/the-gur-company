import { matchedData } from "express-validator";
import Newsletter from "../models/Newsletter.js";

export const subscribe = async (req, res) => {
  const { email } = matchedData(req, { locations: ["body"] });
  await Newsletter.findOneAndUpdate(
    { email },
    {
      $set: { isActive: true },
      $setOnInsert: { email, subscribedAt: new Date() },
    },
    { upsert: true, new: true, runValidators: true }
  );
  res.status(200).json({ message: "Thank you for subscribing." });
};

export const listSubscribers = async (req, res) => {
  const subscribers = await Newsletter.find({ isActive: true })
    .select("email subscribedAt")
    .sort({ subscribedAt: -1 })
    .limit(500);
  res.json({ subscribers });
};
