import assert from "node:assert/strict";
import test from "node:test";
import {
  getBrandConfig,
  getSiteUrl,
  parseUndaProduct,
} from "../src/brand/brand-config.ts";

test("selects core brand config by default", () => {
  assert.equal(getBrandConfig({}).key, "core");
});

test("selects a configured product", () => {
  const brand = getBrandConfig({ NEXT_PUBLIC_UNDA_PRODUCT: "finance" });

  assert.equal(brand.key, "finance");
  assert.equal(brand.domain, "finance.unda.pro");
});

test("rejects unsupported products", () => {
  assert.throws(
    () => parseUndaProduct("unknown"),
    /Unsupported NEXT_PUBLIC_UNDA_PRODUCT/,
  );
});

test("requires NEXT_PUBLIC_SITE_URL in production", () => {
  assert.throws(
    () => getSiteUrl({ NODE_ENV: "production" }),
    /NEXT_PUBLIC_SITE_URL is required/,
  );
});

test("rejects invalid site URLs", () => {
  assert.throws(
    () => getSiteUrl({ NEXT_PUBLIC_SITE_URL: "/relative" }),
    /valid absolute URL/,
  );
});

test("accepts absolute http and https site URLs", () => {
  assert.equal(
    getSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://social.unda.pro" }).origin,
    "https://social.unda.pro",
  );
});
