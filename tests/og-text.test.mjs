import assert from "node:assert/strict";
import test from "node:test";
import {
  clampOgImageInput,
  clampOgText,
  normalizeOgText,
  OG_TEXT_LIMITS,
} from "../src/brand/og/og-types.ts";

test("normalizes repeated whitespace", () => {
  assert.equal(normalizeOgText("  Case   Study\nTitle  "), "Case Study Title");
});

test("clamps overlong text with an ellipsis", () => {
  const result = clampOgText("A title that is intentionally much longer than the allowed field", 24);

  assert.ok(result.length <= 25);
  assert.ok(result.endsWith("…"));
});

test("clamps dynamic OG input fields", () => {
  const result = clampOgImageInput({
    eyebrow: "A very long eyebrow label that should not fit",
    title:
      "This is a long title for a dynamic Open Graph image that should never be allowed to overflow into a third line",
    subtitle:
      "This subtitle repeats enough detail to require clamping before it can exceed the two-line area available in the approved template.",
  });

  assert.ok(result.eyebrow.length <= OG_TEXT_LIMITS.eyebrow + 1);
  assert.ok(result.title.length <= OG_TEXT_LIMITS.title + 1);
  assert.ok(result.subtitle);
  assert.ok(result.subtitle.length <= OG_TEXT_LIMITS.subtitle + 1);
  assert.equal(result.titleSize, 60);
});
