import { matchedData } from "express-validator";
import Contact from "../models/Contact.js";
import { AppError } from "../middleware/AppError.js";

export const createContact = async (req, res) => {
  const data = matchedData(req, { locations: ["body"] });
  const contact = await Contact.create(data);
  res.status(201).json({
    message: "Your enquiry was received.",
    enquiryId: contact.id,
  });
};

export const listContacts = async (req, res) => {
  const contacts = await Contact.find()
    .select("name email subject message status createdAt")
    .sort({ createdAt: -1 })
    .limit(200);
  res.json({ contacts });
};

export const updateContactStatus = async (req, res) => {
  const { status } = matchedData(req, { locations: ["body"] });
  const contact = await Contact.findByIdAndUpdate(
    req.params.id,
    { $set: { status } },
    { new: true, runValidators: true }
  ).select("name email subject message status createdAt");
  if (!contact) throw new AppError("Enquiry was not found", 404);
  res.json({ contact });
};
