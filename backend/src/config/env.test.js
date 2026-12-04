import assert from "node:assert/strict";
import test from "node:test";
import { getConfig } from "./env.js";

test("rejects invalid port configuration without exposing values", () => {
  const previousPort = process.env.PORT;
  process.env.PORT = "invalid";

  try {
    assert.throws(() => getConfig(), /PORT must be a valid TCP port/);
  } finally {
    if (previousPort === undefined) delete process.env.PORT;
    else process.env.PORT = previousPort;
  }
});

test("rejects an unconfigured MongoDB placeholder", () => {
  const previousPort = process.env.PORT;
  const previousMongoUri = process.env.MONGODB_URI;
  const previousJwtSecret = process.env.JWT_SECRET;
  process.env.PORT = "5000";
  process.env.MONGODB_URI = "REPLACE_WITH_MONGODB_CONNECTION_STRING";
  process.env.JWT_SECRET = "test_secret_for_configuration_validation_123456";

  try {
    assert.throws(() => getConfig(), /MONGODB_URI must be configured/);
  } finally {
    if (previousPort === undefined) delete process.env.PORT;
    else process.env.PORT = previousPort;
    if (previousMongoUri === undefined) delete process.env.MONGODB_URI;
    else process.env.MONGODB_URI = previousMongoUri;
    if (previousJwtSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = previousJwtSecret;
  }
});

test("allows localhost and loopback Vite origins by default", () => {
  const keys = [
    "PORT",
    "MONGODB_URI",
    "JWT_SECRET",
    "SHIPPING_FEE_INR",
    "FREE_SHIPPING_THRESHOLD_INR",
    "CORS_ORIGINS",
    "COOKIE_SAME_SITE",
    "COOKIE_SECURE",
    "NODE_ENV",
    "RAZORPAY_KEY_ID",
    "RAZORPAY_KEY_SECRET",
    "CHECKOUT_COUPON_CODE",
    "CHECKOUT_COUPON_PERCENT",
  ];
  const previous = new Map(keys.map((key) => [key, process.env[key]]));
  process.env.PORT = "5000";
  process.env.MONGODB_URI = "mongodb://127.0.0.1:27017/gurcompany-test";
  process.env.JWT_SECRET = "test_secret_for_cors_configuration_123456";
  process.env.SHIPPING_FEE_INR = "50";
  process.env.FREE_SHIPPING_THRESHOLD_INR = "1000";
  delete process.env.CORS_ORIGINS;
  process.env.COOKIE_SAME_SITE = "lax";
  process.env.COOKIE_SECURE = "false";
  process.env.NODE_ENV = "development";
  process.env.RAZORPAY_KEY_ID = "";
  process.env.RAZORPAY_KEY_SECRET = "";
  process.env.CHECKOUT_COUPON_CODE = "";
  process.env.CHECKOUT_COUPON_PERCENT = "0";

  try {
    assert.deepEqual(getConfig().corsOrigins, [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
    ]);
  } finally {
    for (const [key, value] of previous) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});
