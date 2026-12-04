import { Router } from "express";
import { body, param } from "express-validator";
import {
  createReview,
  listAdminReviews,
  listApprovedReviews,
  moderateReview,
} from "../controllers/reviewController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = Router();

router.get("/", listApprovedReviews);
router.get("/admin", requireAuth, requireAdmin, listAdminReviews);
router.post(
  "/:productId",
  requireAuth,
  [
    param("productId").isMongoId(),
    body("rating").isInt({ min: 1, max: 5 }).toInt(),
    body("title").trim().isLength({ min: 1, max: 120 }),
    body("body").trim().isLength({ min: 1, max: 2000 }),
  ],
  validateRequest,
  createReview
);
router.patch(
  "/admin/:id",
  requireAuth,
  requireAdmin,
  [
    param("id").isMongoId(),
    body("status").isIn(["approved", "rejected"]),
  ],
  validateRequest,
  moderateReview
);

export default router;
