import { Router } from "express";
import rateLimit from "express-rate-limit";
import { body } from "express-validator";
import { listSubscribers, subscribe } from "../controllers/newsletterController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = Router();
const subscriptionLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
});

router.post(
  "/",
  subscriptionLimiter,
  [body("email").trim().isEmail().normalizeEmail().isLength({ max: 254 })],
  validateRequest,
  subscribe
);
router.get("/", requireAuth, requireAdmin, listSubscribers);

export default router;
