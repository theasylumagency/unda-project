import { notFound } from "next/navigation";
import { getBrandConfig, getSiteUrl } from "@/brand/brand-config";
import { HomePage } from "@/components/home/HomePage";
import { getHomeContent } from "@/content/home";
import { financeOperatorStatus, financeOperatorUrl, loginUrl, asylumAgencyUrl } from "@/lib/config";
import { isLocale } from "@/lib/i18n";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const content = getHomeContent(locale);
  const brand = getBrandConfig();
  const siteUrl = getSiteUrl();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.siteName,
    url: new URL(`/${locale}`, siteUrl).toString(),
    description: content.metadata.description,
    parentOrganization: {
      "@type": "Organization",
      name: "The Asylum",
      url: asylumAgencyUrl,
    },
  };

  return (
    <>
      <HomePage
        content={content}
        locale={locale}
        financeStatus={financeOperatorStatus}
        financeUrl={financeOperatorUrl}
        loginUrl={loginUrl}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
