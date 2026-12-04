import { Router } from "express";
import { body } from "express-validator";
import {
  getPaymentConfiguration,
  verifyRazorpayPayment,
} from "../controllers/orderController.js";
import { requireAuth } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = Router();

router.get("/configuration", getPaymentConfiguration);
router.post(
  "/razorpay/verify",
  requireAuth,
  [
    body("razorpayOrderId").trim().isLength({ min: 1, max: 100 }),
    body("razorpayPaymentId").trim().isLength({ min: 1, max: 100 }),
    body("razorpaySignature").trim().matches(/^[a-f0-9]{64}$/i),
  ],
  validateRequest,
  verifyRazorpayPayment
);

export default router;
