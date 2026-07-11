import type { HomeContent } from "@/content/home";
import type { Locale } from "@/lib/i18n";
import type { FinanceOperatorStatus } from "@/lib/config";
import { DirectionSelector } from "./DirectionSelector";
import { OpeningFrame } from "./OpeningFrame";
import { OperatorDifference } from "./OperatorDifference";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import styles from "./home.module.css";

type HomePageProps = {
  content: HomeContent;
  locale: Locale;
  financeStatus: FinanceOperatorStatus;
  financeUrl: string;
  loginUrl: string;
};

export function HomePage({
  content,
  locale,
  financeStatus,
  financeUrl,
  loginUrl,
}: HomePageProps) {
  return (
    <div className={styles.pageShell}>
      <SiteHeader content={content.navigation} locale={locale} loginUrl={loginUrl} />
      <main>
        <OpeningFrame content={content.opening} />
        <OperatorDifference content={content.difference} />
        <DirectionSelector
          content={content.directions}
          contactContent={content.contact}
          locale={locale}
          financeStatus={financeStatus}
          financeUrl={financeUrl}
        />
      </main>
      <SiteFooter content={content.footer} locale={locale} />
    </div>
  );
}
