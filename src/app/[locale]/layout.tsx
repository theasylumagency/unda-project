import { Geist_Mono, Noto_Sans_Georgian } from "next/font/google";
import { notFound } from "next/navigation";
import { createBrandMetadata, viewport } from "@/brand/metadata";
import { getHomeContent } from "@/content/home";
import { Suspense } from "react";
import { isLocale, locales } from "@/lib/i18n";
import { MetaPixel } from "@/components/analytics/meta-pixel";
import "../globals.css";

export { viewport };
const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";
const sans = Noto_Sans_Georgian({
  variable: "--font-sans",
  subsets: ["georgian", "latin"],
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { metadata } = getHomeContent(locale);

  return createBrandMetadata({
    canonical: `/${locale}`,
    description: metadata.description,
    languages: { en: "/en", ka: "/ka", "x-default": "/en" },
    locale,
    title: metadata.title,
  });
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} className={`${sans.variable} ${mono.variable}`}>
      <body>
        {children}
        <Suspense fallback={null}>
          <MetaPixel
            pixelId={pixelId}
            enabled={true}
          />
        </Suspense>
      </body>
    </html>
  );
}
