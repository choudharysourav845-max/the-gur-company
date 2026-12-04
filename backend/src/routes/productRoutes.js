import { Router } from "express";
import { body, param } from "express-validator";
import {
  createProduct,
  deactivateProduct,
  getProduct,
  imageUrlIsAllowed,
  listAdminProducts,
  listProducts,
  updateProduct,
} from "../controllers/productController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = Router();

const imageRules = (partial = false) => [
  body("images")
    .if((value) => !partial || value !== undefined)
    .isArray({ min: 1, max: 10 })
    .withMessage("Add 1–10 product images"),
  body("images.*.url")
    .if((value, { req }) => !partial || req.body.images !== undefined)
    .custom(imageUrlIsAllowed)
    .withMessage("Images must use an HTTPS URL or a /products/ asset path"),
  body("images.*.alt")
    .if((value, { req }) => !partial || req.body.images !== undefined)
    .optional()
    .trim()
    .isLength({ max: 160 }),
];

const productRules = (partial = false) => [
  body("name").if((value) => !partial || value !== undefined).trim().isLength({ min: 1, max: 160 }),
  body("slug")
    .if((value) => !partial || value !== undefined)
    .trim()
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .withMessage("Slug must contain lowercase letters, numbers and hyphens"),
  body("sku")
    .if((value) => !partial || value !== undefined)
    .trim()
    .isLength({ min: 1, max: 80 }),
  body("description")
    .if((value) => !partial || value !== undefined)
    .trim()
    .isLength({ min: 1, max: 5000 }),
  body("category")
    .if((value) => !partial || value !== undefined)
    .isMongoId()
    .withMessage("A valid category is required"),
  body("price")
    .if((value) => !partial || value !== undefined)
    .isInt({ min: 0, max: 100000000 })
    .toInt(),
  body("stock")
    .if((value) => !partial || value !== undefined)
    .isInt({ min: 0, max: 100000 })
    .toInt(),
  body("tags").optional().isArray({ max: 20 }),
  body("tags.*").optional().trim().isLength({ min: 1, max: 40 }),
  body("isActive").optional().isBoolean().toBoolean(),
];

router.get("/", listProducts);
router.get("/admin", requireAuth, requireAdmin, listAdminProducts);
router.post(
  "/",
  requireAuth,
  requireAdmin,
  [...productRules(), ...imageRules()],
  validateRequest,
  createProduct
);
router.patch(
  "/:id",
  requireAuth,
  requireAdmin,
  [param("id").isMongoId(), ...productRules(true), ...imageRules(true)],
  validateRequest,
  updateProduct
);
router.delete(
  "/:id",
  requireAuth,
  requireAdmin,
  [param("id").isMongoId()],
  validateRequest,
  deactivateProduct
);
router.get("/:slug", getProduct);

export default router;
