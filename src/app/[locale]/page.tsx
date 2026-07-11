import { notFound } from "next/navigation";
import { HomePage } from "@/components/home/HomePage";
import { getHomeContent } from "@/content/home";
import { financeOperatorStatus, financeOperatorUrl, loginUrl } from "@/lib/config";
import { isLocale } from "@/lib/i18n";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const content = getHomeContent(locale);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://unda.ai";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "unda.ai",
    url: `${siteUrl}/${locale}`,
    description: content.metadata.description,
    parentOrganization: {
      "@type": "Organization",
      name: "The Asylum",
      url: "https://theasylum.agency/",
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
