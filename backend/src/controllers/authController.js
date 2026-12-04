import jwt from "jsonwebtoken";
import { matchedData } from "express-validator";
import User from "../models/User.js";
import { AppError } from "../middleware/AppError.js";

const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
  addresses: user.addresses,
});

const setAuthCookie = (res, user, config) => {
  const token = jwt.sign({ sub: user.id }, config.jwtSecret, {
    algorithm: "HS256",
    expiresIn: "1d",
  });

  res.cookie("tgc_access_token", token, {
    httpOnly: true,
    secure: config.cookieSecure,
    sameSite: config.cookieSameSite,
    maxAge: 24 * 60 * 60 * 1000,
    path: "/",
  });
  res.set("Cache-Control", "no-store");
};

export const register = async (req, res) => {
  const { name, email, password, phone = "" } = matchedData(req, {
    locations: ["body"],
  });

  if (await User.exists({ email })) {
    throw new AppError("Unable to create account with those details", 409);
  }

  const user = await User.create({ name, email, password, phone });
  setAuthCookie(res, user, req.app.locals.config);
  res.status(201).json({ user: publicUser(user) });
};

export const login = async (req, res) => {
  const { email, password } = matchedData(req, { locations: ["body"] });
  const user = await User.findOne({ email }).select("+password");
  if (!user || !user.isActive || !(await user.comparePassword(password))) {
    throw new AppError("Email or password is incorrect", 401);
  }

  setAuthCookie(res, user, req.app.locals.config);
  res.json({ user: publicUser(user) });
};

export const logout = (req, res) => {
  const config = req.app.locals.config;
  res.clearCookie("tgc_access_token", {
    httpOnly: true,
    secure: config.cookieSecure,
    sameSite: config.cookieSameSite,
    path: "/",
  });
  res.set("Cache-Control", "no-store");
  res.status(204).end();
};

export const getCurrentUser = (req, res) => {
  res.set("Cache-Control", "no-store");
  res.json({ user: publicUser(req.user) });
};

export const updateProfile = async (req, res) => {
  const { name, phone } = matchedData(req, { locations: ["body"] });
  req.user.name = name;
  req.user.phone = phone || "";
  await req.user.save();
  res.json({ user: publicUser(req.user) });
};

export const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = matchedData(req, {
    locations: ["body"],
  });
  const user = await User.findById(req.user.id).select("+password");
  if (!user || !(await user.comparePassword(currentPassword))) {
    throw new AppError("Current password is incorrect", 400);
  }

  user.password = newPassword;
  await user.save();
  setAuthCookie(res, user, req.app.locals.config);
  res.status(204).end();
};

export const listAddresses = (req, res) => {
  res.json({ addresses: req.user.addresses });
};

export const addAddress = async (req, res) => {
  const { address } = matchedData(req, { locations: ["body"] });
  req.user.addresses.push(address);
  await req.user.save();
  res.status(201).json({ addresses: req.user.addresses });
};

export const updateAddress = async (req, res) => {
  const { address } = matchedData(req, { locations: ["body"] });
  const savedAddress = req.user.addresses.id(req.params.addressId);
  if (!savedAddress) throw new AppError("Address was not found", 404);
  savedAddress.set(address);
  await req.user.save();
  res.json({ addresses: req.user.addresses });
};

export const deleteAddress = async (req, res) => {
  const savedAddress = req.user.addresses.id(req.params.addressId);
  if (!savedAddress) throw new AppError("Address was not found", 404);
  savedAddress.deleteOne();
  await req.user.save();
  res.json({ addresses: req.user.addresses });
};

