import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateDiscount,
  calculateShipping,
  razorpayIsConfigured,
} from "./orderController.js";

test("shipping uses the configured fee below the free-shipping threshold", () => {
  const config = { shippingFee: 50, freeShippingThreshold: 1000 };
  assert.equal(calculateShipping(999, config), 50);
});

test("shipping is free at and above the configured threshold", () => {
  const config = { shippingFee: 50, freeShippingThreshold: 1000 };
  assert.equal(calculateShipping(1000, config), 0);
  assert.equal(calculateShipping(1500, config), 0);
});

test("shipping charges and thresholds come from backend configuration", () => {
  const config = { shippingFee: 75, freeShippingThreshold: 2000 };
  assert.equal(calculateShipping(1500, config), 75);
  assert.equal(calculateShipping(2000, config), 0);
});

test("coupon discounts use the configured server-side percentage", () => {
  const config = {
    checkoutCouponCode: "GUR10",
    checkoutCouponPercent: 10,
  };

  assert.equal(calculateDiscount(999, "gur10", config), 99);
  assert.equal(calculateDiscount(999, undefined, config), 0);
  assert.throws(
    () => calculateDiscount(999, "UNKNOWN", config),
    /Coupon code is invalid or unavailable/
  );
});

test("Razorpay is enabled only with a test key and server secret", () => {
  assert.equal(
    razorpayIsConfigured({
      razorpayKeyId: "rzp_test_example",
      razorpayKeySecret: "test-secret",
    }),
    true
  );
  assert.equal(
    razorpayIsConfigured({
      razorpayKeyId: "rzp_live_example",
      razorpayKeySecret: "live-secret",
    }),
    false
  );
  assert.equal(
    razorpayIsConfigured({
      razorpayKeyId: "rzp_test_example",
      razorpayKeySecret: "",
    }),
    false
  );
});
