import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { syncBrandAssets } from "../scripts/sync-brand-assets.mjs";

async function seedBrandAssetTree() {
  const root = await mkdtemp(join(tmpdir(), "unda-brand-assets-"));
  const iconDir = join(root, "public/brand/icons");
  const ogDir = join(root, "public/brand/og");

  await mkdir(iconDir, { recursive: true });
  await mkdir(ogDir, { recursive: true });
  await writeFile(join(iconDir, "favicon.ico"), "ico");
  await writeFile(join(iconDir, "icon-512.png"), "icon");
  await writeFile(join(iconDir, "apple-touch-icon.png"), "apple");
  await writeFile(join(ogDir, "og-unda-default.png"), "core-og");
  await writeFile(join(ogDir, "og-social-default.png"), "social-og");
  await writeFile(join(ogDir, "og-finance-default.png"), "finance-og");
  await writeFile(join(ogDir, "og-custom-default.png"), "custom-og");

  return root;
}

test("syncs selected product OG images, alt text, favicon, and app icons", async () => {
  const root = await seedBrandAssetTree();

  await syncBrandAssets({
    root,
    env: { NEXT_PUBLIC_UNDA_PRODUCT: "social" },
  });

  assert.equal(await readFile(join(root, "src/app/[locale]/opengraph-image.png"), "utf8"), "social-og");
  assert.equal(await readFile(join(root, "src/app/[locale]/twitter-image.png"), "utf8"), "social-og");
  assert.match(
    await readFile(join(root, "src/app/[locale]/opengraph-image.alt.txt"), "utf8"),
    /social\.unda\.pro/,
  );
  assert.ok((await stat(join(root, "src/app/favicon.ico"))).isFile());
  assert.ok((await stat(join(root, "src/app/icon.png"))).isFile());
  assert.ok((await stat(join(root, "src/app/apple-icon.png"))).isFile());
});

test("fails on unsupported products", async () => {
  const root = await seedBrandAssetTree();

  await assert.rejects(
    syncBrandAssets({
      root,
      env: { NEXT_PUBLIC_UNDA_PRODUCT: "other" },
    }),
    /Unsupported NEXT_PUBLIC_UNDA_PRODUCT/,
  );
});
