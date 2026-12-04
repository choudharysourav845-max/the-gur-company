import { Router } from "express";
import { body, param } from "express-validator";
import {
  createContact,
  listContacts,
  updateContactStatus,
} from "../controllers/contactController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = Router();

router.post(
  "/",
  [
    body("name").trim().isLength({ min: 1, max: 100 }),
    body("email").trim().isEmail().normalizeEmail().isLength({ max: 254 }),
    body("subject").trim().isLength({ min: 1, max: 160 }),
    body("message").trim().isLength({ min: 1, max: 5000 }),
  ],
  validateRequest,
  createContact
);
router.get("/", requireAuth, requireAdmin, listContacts);
router.patch(
  "/:id/status",
  requireAuth,
  requireAdmin,
  [
    param("id").isMongoId(),
    body("status").isIn(["new", "read", "resolved"]),
  ],
  validateRequest,
  updateContactStatus
);

export default router;
