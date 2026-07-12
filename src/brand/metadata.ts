import type { Metadata, Viewport } from "next";
import { getBrandConfig, getSiteUrl } from "@/brand/brand-config";

type BrandMetadataInput = {
  canonical?: string;
  description?: string;
  languages?: NonNullable<Metadata["alternates"]>["languages"];
  locale?: "en" | "ka";
  title?: string;
};

export function createBrandMetadata({
  canonical = "/",
  description,
  languages,
  locale = "ka",
  title,
}: BrandMetadataInput = {}): Metadata {
  const brand = getBrandConfig();
  const resolvedTitle = title ?? brand.title;
  const resolvedDescription = description ?? brand.description;

  return {
    metadataBase: getSiteUrl(),
    title: {
      default: resolvedTitle,
      template: `%s — ${brand.domain}`,
    },
    description: resolvedDescription,
    applicationName: brand.siteName,
    alternates: {
      canonical,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      type: "website",
      locale: locale === "ka" ? "ka_GE" : "en_US",
      alternateLocale: locale === "ka" ? ["en_US"] : ["ka_GE"],
      url: canonical,
      siteName: brand.siteName,
      title: resolvedTitle,
      description: resolvedDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
    },
    formatDetection: {
      telephone: false,
      email: false,
      address: false,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};
