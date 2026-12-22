import { copyFile, mkdir, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const products = {
  core: {
    ogFile: "og-unda-default.png",
    ogAlt: "unda.pro — AI Operator Platform",
  },
  social: {
    ogFile: "og-social-default.png",
    ogAlt: "social.unda.pro — Your social media operator",
  },
  finance: {
    ogFile: "og-finance-default.png",
    ogAlt: "finance.unda.pro — Finance operations, continuously organized",
  },
  custom: {
    ogFile: "og-custom-default.png",
    ogAlt: "unda.pro — Custom AI Operators",
  },
};

async function assertFile(path) {
  const file = await stat(path).catch(() => null);

  if (!file?.isFile()) {
    throw new Error(`Required brand asset is missing: ${path}`);
  }
}

async function copyRequiredFile(from, to) {
  await assertFile(from);
  await mkdir(dirname(to), { recursive: true });
  await copyFile(from, to);
}

export async function syncBrandAssets({
  env = process.env,
  root = process.cwd(),
} = {}) {
  const productKey = env.NEXT_PUBLIC_UNDA_PRODUCT ?? "core";
  const product = products[productKey];

  if (!product) {
    throw new Error(
      `Unsupported NEXT_PUBLIC_UNDA_PRODUCT "${productKey}". Supported values: ${Object.keys(products).join(", ")}.`,
    );
  }

  const appDir = join(root, "src/app");
  const localizedAppDir = join(appDir, "[locale]");
  const iconDir = join(root, "public/brand/icons");
  const ogDir = join(root, "public/brand/og");
  const selectedOg = join(ogDir, product.ogFile);

  await copyRequiredFile(selectedOg, join(localizedAppDir, "opengraph-image.png"));
  await copyRequiredFile(selectedOg, join(localizedAppDir, "twitter-image.png"));
  await writeFile(join(localizedAppDir, "opengraph-image.alt.txt"), product.ogAlt, "utf8");
  await writeFile(join(localizedAppDir, "twitter-image.alt.txt"), product.ogAlt, "utf8");
  await copyRequiredFile(join(iconDir, "favicon.ico"), join(appDir, "favicon.ico"));
  await copyRequiredFile(join(iconDir, "icon-512.png"), join(appDir, "icon.png"));
  await copyRequiredFile(join(iconDir, "apple-touch-icon.png"), join(appDir, "apple-icon.png"));
}

const isMain = process.argv[1] === fileURLToPath(import.meta.url);

if (isMain) {
  syncBrandAssets().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
