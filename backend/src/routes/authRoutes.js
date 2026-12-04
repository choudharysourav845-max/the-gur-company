import { Router } from "express";
import rateLimit from "express-rate-limit";
import { body, param } from "express-validator";
import {
  changePassword,
  addAddress,
  deleteAddress,
  getCurrentUser,
  listAddresses,
  login,
  logout,
  register,
  updateAddress,
  updateProfile,
} from "../controllers/authController.js";
import { requireAuth } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = Router();
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
});

const passwordRules = (field) =>
  body(field)
    .isString()
    .isLength({ min: 12, max: 128 })
    .withMessage("Password must be 12–128 characters long")
    .matches(/[a-z]/)
    .withMessage("Password must include a lowercase letter")
    .matches(/[A-Z]/)
    .withMessage("Password must include an uppercase letter")
    .matches(/[0-9]/)
    .withMessage("Password must include a number")
    .matches(/[^A-Za-z0-9]/)
    .withMessage("Password must include a symbol");

const addressRules = (path = "address") => [
  body(`${path}.label`).optional().trim().isLength({ max: 40 }),
  body(`${path}.recipient`).trim().isLength({ min: 1, max: 100 }),
  body(`${path}.phone`).trim().matches(/^[0-9+() -]{7,24}$/),
  body(`${path}.street`).trim().isLength({ min: 1, max: 200 }),
  body(`${path}.apartment`).optional().trim().isLength({ max: 200 }),
  body(`${path}.city`).trim().isLength({ min: 1, max: 100 }),
  body(`${path}.state`).trim().isLength({ min: 1, max: 100 }),
  body(`${path}.postalCode`).matches(/^[0-9]{6}$/),
  body(`${path}.country`).optional().trim().isLength({ min: 1, max: 80 }),
];

router.post(
  "/register",
  loginLimiter,
  [
    body("name").trim().isLength({ min: 1, max: 100 }),
    body("email").trim().isEmail().normalizeEmail().isLength({ max: 254 }),
    passwordRules("password"),
    body("phone").optional({ values: "falsy" }).trim().isLength({ max: 24 }),
  ],
  validateRequest,
  register
);

router.post(
  "/login",
  loginLimiter,
  [
    body("email").trim().isEmail().normalizeEmail().isLength({ max: 254 }),
    body("password").isString().isLength({ min: 1, max: 128 }),
  ],
  validateRequest,
  login
);

router.post("/logout", logout);
router.get("/me", requireAuth, getCurrentUser);
router.patch(
  "/profile",
  requireAuth,
  [
    body("name").trim().isLength({ min: 1, max: 100 }),
    body("phone").optional({ values: "falsy" }).trim().isLength({ max: 24 }),
  ],
  validateRequest,
  updateProfile
);
router.patch(
  "/password",
  requireAuth,
  [
    body("currentPassword").isString().isLength({ min: 1, max: 128 }),
    passwordRules("newPassword"),
  ],
  validateRequest,
  changePassword
);
router.get("/addresses", requireAuth, listAddresses);
router.post(
  "/addresses",
  requireAuth,
  addressRules(),
  validateRequest,
  addAddress
);
router.patch(
  "/addresses/:addressId",
  requireAuth,
  [param("addressId").isMongoId(), ...addressRules()],
  validateRequest,
  updateAddress
);
router.delete(
  "/addresses/:addressId",
  requireAuth,
  [param("addressId").isMongoId()],
  validateRequest,
  deleteAddress
);

export default router;
