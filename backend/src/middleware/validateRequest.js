import { validationResult } from "express-validator";
import { AppError } from "./AppError.js";

export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const firstError = errors.array({ onlyFirstError: true })[0];
    next(new AppError(firstError.msg, 400));
    return;
  }

  next();
};
