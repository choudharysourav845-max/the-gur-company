import assert from "node:assert/strict";
import test from "node:test";
import { imageUrlIsAllowed } from "./productController.js";

test("product images allow HTTPS URLs and local catalog assets", () => {
  assert.equal(imageUrlIsAllowed("https://cdn.example.com/product.jpg"), true);
  assert.equal(imageUrlIsAllowed("/products/powder.jpg"), true);
});

test("product images reject insecure and script URLs", () => {
  assert.equal(imageUrlIsAllowed("http://cdn.example.com/product.jpg"), false);
  assert.equal(imageUrlIsAllowed("javascript:alert(1)"), false);
  assert.equal(imageUrlIsAllowed("//cdn.example.com/product.jpg"), false);
});
