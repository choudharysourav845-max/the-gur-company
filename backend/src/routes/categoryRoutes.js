import { Router } from "express";
import { body, param } from "express-validator";
import {
  createCategory,
  deactivateCategory,
  listAdminCategories,
  listCategories,
  updateCategory,
} from "../controllers/categoryController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = Router();

router.get("/", listCategories);
router.get("/admin", requireAuth, requireAdmin, listAdminCategories);
router.post(
  "/",
  requireAuth,
  requireAdmin,
  [
    body("name").trim().isLength({ min: 1, max: 80 }),
    body("slug")
      .trim()
      .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    body("description").optional().trim().isLength({ max: 500 }),
  ],
  validateRequest,
  createCategory
);
router.patch(
  "/:id",
  requireAuth,
  requireAdmin,
  [
    param("id").isMongoId(),
    body("name").optional().trim().isLength({ min: 1, max: 80 }),
    body("slug")
      .optional()
      .trim()
      .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    body("description").optional().trim().isLength({ max: 500 }),
    body("isActive").optional().isBoolean().toBoolean(),
  ],
  validateRequest,
  updateCategory
);
router.delete(
  "/:id",
  requireAuth,
  requireAdmin,
  [param("id").isMongoId()],
  validateRequest,
  deactivateCategory
);

export default router;
