export type UndaProduct = "core" | "social" | "finance" | "custom";

export type BrandConfig = {
  key: UndaProduct;
  domain: string;
  siteName: string;
  title: string;
  description: string;
  eyebrow: string;
  accent: `#${string}`;
  defaultOgImage: string;
  ogAlt: string;
  manifestName: string;
  manifestShortName: string;
};

type Env = Record<string, string | undefined>;

export const BRAND_CONFIG: Record<UndaProduct, BrandConfig> = {
  core: {
    key: "core",
    domain: "unda.pro",
    siteName: "unda.pro",
    title: "unda.pro — AI Operator Platform",
    description:
      "AI operators built to organize recurring work and reduce constant manual attention.",
    eyebrow: "AI Operator Platform",
    accent: "#D8D8D3",
    defaultOgImage: "/brand/og/og-unda-default.png",
    ogAlt: "unda.pro — AI Operator Platform",
    manifestName: "unda.pro",
    manifestShortName: "unda",
  },
  social: {
    key: "social",
    domain: "social.unda.pro",
    siteName: "social.unda.pro",
    title: "social.unda.pro — Your Social Media Operator",
    description:
      "From Brand Brain to content, review, scheduling, and direct publishing.",
    eyebrow: "Social Operator",
    accent: "#FF2D7A",
    defaultOgImage: "/brand/og/og-social-default.png",
    ogAlt: "social.unda.pro — Your social media operator",
    manifestName: "social.unda.pro",
    manifestShortName: "unda social",
  },
  finance: {
    key: "finance",
    domain: "finance.unda.pro",
    siteName: "finance.unda.pro",
    title: "finance.unda.pro — Finance Operator",
    description:
      "Finance operations that remain continuously organized, visible, and under control.",
    eyebrow: "Finance Operator",
    accent: "#00D1A1",
    defaultOgImage: "/brand/og/og-finance-default.png",
    ogAlt: "finance.unda.pro — Finance operations, continuously organized",
    manifestName: "finance.unda.pro",
    manifestShortName: "unda finance",
  },
  custom: {
    key: "custom",
    domain: "unda.pro",
    siteName: "unda.pro",
    title: "Custom AI Operators — unda.pro",
    description:
      "Purpose-built AI operators designed around unique business processes and workflows.",
    eyebrow: "Custom AI Operators",
    accent: "#7A5CFF",
    defaultOgImage: "/brand/og/og-custom-default.png",
    ogAlt: "unda.pro — Custom AI Operators",
    manifestName: "unda.pro",
    manifestShortName: "unda",
  },
};

const supportedProducts = Object.keys(BRAND_CONFIG) as UndaProduct[];

export function parseUndaProduct(value: string | undefined): UndaProduct {
  const product = value ?? "core";

  if (supportedProducts.includes(product as UndaProduct)) {
    return product as UndaProduct;
  }

  throw new Error(
    `Unsupported NEXT_PUBLIC_UNDA_PRODUCT "${product}". Supported values: ${supportedProducts.join(", ")}.`,
  );
}

export function getBrandConfig(env: Env = process.env): BrandConfig {
  return BRAND_CONFIG[parseUndaProduct(env.NEXT_PUBLIC_UNDA_PRODUCT)];
}

export function getSiteUrl(env: Env = process.env): URL {
  const value = env.NEXT_PUBLIC_SITE_URL;

  if (!value) {
    if (env.NODE_ENV === "production") {
      throw new Error("NEXT_PUBLIC_SITE_URL is required for production metadata.");
    }

    return new URL("http://localhost:3000");
  }

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL must be a valid absolute URL. Received: "${value}".`);
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`NEXT_PUBLIC_SITE_URL must use http or https. Received: "${value}".`);
  }

  return url;
}
