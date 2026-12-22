import { getHomeContent } from "@/content/home";
import { isLocale } from "@/lib/i18n";
import { createOgImage } from "@/brand/og/create-og-image";
import { OG_SIZE } from "@/brand/og/og-types";

export const alt = "unda.pro case study";
export const size = OG_SIZE;
export const contentType = "image/png";
export const runtime = "nodejs";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  try {
    const { locale: rawLocale, slug } = await params;
    const locale = isLocale(rawLocale) ? rawLocale : "en";
    const content = getHomeContent(locale);
    const title = slug
      .split("-")
      .filter(Boolean)
      .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
      .join(" ");

    return createOgImage({
      eyebrow: "Case Study",
      title: title || content.metadata.title,
      subtitle: content.metadata.description,
      product: "core",
    });
  } catch (error) {
    console.error("Failed to generate work OG image.", error);

    return createOgImage({
      eyebrow: "Case Study",
      title: "unda.pro",
      subtitle: "AI operators built to keep recurring work moving.",
      product: "core",
    });
  }
}
