import { Router } from "express";
import { body, param } from "express-validator";
import {
  cancelMyOrder,
  createOrder,
  getMyOrder,
  listAdminOrders,
  listMyOrders,
  quoteOrder,
  updateOrderStatus,
} from "../controllers/orderController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = Router();
const phonePattern = /^[0-9+() -]{7,24}$/;

const addressRules = [
  body("shippingAddress.recipient").trim().isLength({ min: 1, max: 100 }),
  body("shippingAddress.email").trim().isEmail().normalizeEmail().isLength({ max: 254 }),
  body("shippingAddress.phone").trim().matches(phonePattern),
  body("shippingAddress.street").trim().isLength({ min: 1, max: 200 }),
  body("shippingAddress.apartment").optional().trim().isLength({ max: 200 }),
  body("shippingAddress.city").trim().isLength({ min: 1, max: 100 }),
  body("shippingAddress.state").trim().isLength({ min: 1, max: 100 }),
  body("shippingAddress.postalCode").matches(/^[0-9]{6}$/),
  body("shippingAddress.country").optional().trim().isLength({ min: 1, max: 80 }),
];

const checkoutItemsRules = (required = false) => {
  const items = body("items");
  if (required) items.exists();
  else items.optional();

  return [
    items.isArray({ min: 1, max: 50 }),
    body("items.*.productId")
      .if((_value, { req }) => Array.isArray(req.body.items))
      .isMongoId(),
    body("items.*.quantity")
      .if((_value, { req }) => Array.isArray(req.body.items))
      .isInt({ min: 1, max: 99 })
      .toInt(),
    body("couponCode")
      .optional({ values: "falsy" })
      .trim()
      .isLength({ min: 1, max: 40 }),
  ];
};

router.post(
  "/quote",
  [...checkoutItemsRules(true)],
  validateRequest,
  quoteOrder
);

router.use(requireAuth);
router.get("/admin", requireAdmin, listAdminOrders);
router.patch(
  "/admin/:id/status",
  requireAdmin,
  [
    param("id").isMongoId(),
    body("status").isIn(["processing", "shipped", "delivered", "cancelled"]),
  ],
  validateRequest,
  updateOrderStatus
);
router.get("/mine", listMyOrders);
router.post(
  "/",
  [
    ...checkoutItemsRules(),
    ...addressRules,
    body("notes").optional().trim().isLength({ max: 1000 }),
    body("paymentMethod").isIn(["cod", "razorpay"]),
  ],
  validateRequest,
  createOrder
);
router.post(
  "/:orderNumber/cancel",
  [param("orderNumber").matches(/^TGC-[A-Z0-9-]{8,40}$/)],
  validateRequest,
  cancelMyOrder
);
router.get(
  "/:orderNumber",
  [param("orderNumber").matches(/^TGC-[A-Z0-9-]{8,40}$/)],
  validateRequest,
  getMyOrder
);

export default router;
