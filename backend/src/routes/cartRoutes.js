import { Router } from "express";
import { body, param } from "express-validator";
import {
  addCartItem,
  getCart,
  removeCartItem,
  updateCartItem,
} from "../controllers/cartController.js";
import { requireAuth } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = Router();

router.use(requireAuth);
router.get("/", getCart);
router.post(
  "/items",
  [
    body("productId").isMongoId(),
    body("quantity").optional().isInt({ min: 1, max: 99 }).toInt(),
  ],
  validateRequest,
  addCartItem
);
router.patch(
  "/items/:productId",
  [
    param("productId").isMongoId(),
    body("quantity").isInt({ min: 1, max: 99 }).toInt(),
  ],
  validateRequest,
  updateCartItem
);
router.delete(
  "/items/:productId",
  [param("productId").isMongoId()],
  validateRequest,
  removeCartItem
);

export default router;
