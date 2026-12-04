import { Router } from "express";
import { body, param } from "express-validator";
import {
  getDashboard,
  listCustomers,
  updateCustomerStatus,
} from "../controllers/adminController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = Router();

router.use(requireAuth, requireAdmin);
router.get("/dashboard", getDashboard);
router.get("/customers", listCustomers);
router.patch(
  "/customers/:id/status",
  [param("id").isMongoId(), body("isActive").isBoolean().toBoolean()],
  validateRequest,
  updateCustomerStatus
);

export default router;
