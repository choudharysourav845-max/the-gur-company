import { Router } from "express";
import { body, param } from "express-validator";
import {
  addWishlistItem,
  getWishlist,
  removeWishlistItem,
} from "../controllers/wishlistController.js";
import { requireAuth } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = Router();

router.use(requireAuth);
router.get("/", getWishlist);
router.post(
  "/items",
  [body("productId").isMongoId()],
  validateRequest,
  addWishlistItem
);
router.delete(
  "/items/:productId",
  [param("productId").isMongoId()],
  validateRequest,
  removeWishlistItem
);

export default router;
