import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { AppError } from "./AppError.js";

export const requireAuth = async (req, res, next) => {
  const token = req.cookies?.tgc_access_token;
  if (!token) {
    throw new AppError("Please sign in to continue", 401);
  }

  let claims;
  try {
    claims = jwt.verify(token, req.app.locals.config.jwtSecret, {
      algorithms: ["HS256"],
    });
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      throw new AppError("Please sign in to continue", 401);
    }
    throw error;
  }

  const user = await User.findById(claims.sub);
  if (!user || !user.isActive) {
    throw new AppError("Please sign in to continue", 401);
  }

  req.user = user;
  next();
};

export const requireAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") {
    next(new AppError("Administrator access is required", 403));
    return;
  }

  next();
};
