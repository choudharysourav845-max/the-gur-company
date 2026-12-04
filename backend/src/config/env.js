import "dotenv/config";

const requiredValue = (name, value, placeholderPrefix) => {
  if (!value || value.startsWith(placeholderPrefix)) {
    throw new Error(`${name} must be configured in backend/.env`);
  }
  return value;
};

export const getConfig = () => {
  const port = Number(process.env.PORT || 5000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a valid TCP port");
  }

  const jwtSecret = requiredValue(
    "JWT_SECRET",
    process.env.JWT_SECRET,
    "REPLACE_WITH_"
  );
  if (jwtSecret.length < 32) {
    throw new Error("JWT_SECRET must be at least 32 characters long");
  }

  const mongoUri = requiredValue(
    "MONGODB_URI",
    process.env.MONGODB_URI,
    "REPLACE_WITH_"
  );

  const shippingFee = Number(
    requiredValue(
      "SHIPPING_FEE_INR",
      process.env.SHIPPING_FEE_INR,
      "REPLACE_WITH_"
    )
  );
  const freeShippingThreshold = Number(
    requiredValue(
      "FREE_SHIPPING_THRESHOLD_INR",
      process.env.FREE_SHIPPING_THRESHOLD_INR,
      "REPLACE_WITH_"
    )
  );
  if (
    !Number.isSafeInteger(shippingFee) ||
    shippingFee < 0 ||
    !Number.isSafeInteger(freeShippingThreshold) ||
    freeShippingThreshold < 1
  ) {
    throw new Error(
      "SHIPPING_FEE_INR must be a non-negative integer and FREE_SHIPPING_THRESHOLD_INR must be a positive integer"
    );
  }

  const cookieSameSite = process.env.COOKIE_SAME_SITE || "lax";
  if (!["strict", "lax", "none"].includes(cookieSameSite)) {
    throw new Error("COOKIE_SAME_SITE must be strict, lax, or none");
  }
  const cookieSecure =
    process.env.NODE_ENV === "production" || process.env.COOKIE_SECURE === "true";
  if (cookieSameSite === "none" && !cookieSecure) {
    throw new Error("COOKIE_SECURE=true is required when COOKIE_SAME_SITE=none");
  }

  const razorpayKeyId = process.env.RAZORPAY_KEY_ID?.trim() || "";
  const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET?.trim() || "";
  if (razorpayKeyId && !/^rzp_test_[A-Za-z0-9]+$/.test(razorpayKeyId)) {
    throw new Error("Only Razorpay test-mode keys are accepted");
  }

  const checkoutCouponCode = process.env.CHECKOUT_COUPON_CODE
    ? process.env.CHECKOUT_COUPON_CODE.trim().toUpperCase()
    : "";
  const checkoutCouponPercent = Number(
    process.env.CHECKOUT_COUPON_PERCENT || 0
  );
  if (
    (checkoutCouponCode &&
      (!/^[A-Z0-9][A-Z0-9_-]{0,39}$/.test(checkoutCouponCode) ||
        !Number.isInteger(checkoutCouponPercent) ||
        checkoutCouponPercent < 1 ||
        checkoutCouponPercent > 100)) ||
    (!checkoutCouponCode && checkoutCouponPercent !== 0)
  ) {
    throw new Error(
      "Configure CHECKOUT_COUPON_CODE and CHECKOUT_COUPON_PERCENT together"
    );
  }

  return {
    nodeEnv: process.env.NODE_ENV || "development",
    port,
    mongoUri,
    jwtSecret,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
    shippingFee,
    freeShippingThreshold,
    corsOrigins: (
      process.env.CORS_ORIGINS ||
      "http://localhost:5173,http://127.0.0.1:5173"
    )
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
    cookieSecure,
    cookieSameSite,
    razorpayKeyId,
    razorpayKeySecret,
    razorpayWebhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET || "",
    checkoutCouponCode,
    checkoutCouponPercent,
  };
};
