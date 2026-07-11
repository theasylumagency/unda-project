import type { HomeContent } from "@/content/home";
import type { Locale } from "@/lib/i18n";
import styles from "./home.module.css";

export function SiteFooter({ content, locale }: { content: HomeContent["footer"]; locale: Locale }) {
  return (
    <footer className={styles.siteFooter}>
      <div className={styles.footerTop}>
        <div>
          <p className={styles.footerCredential}>{content.credential}</p>
          <p className={styles.footerSupporting}>{content.supporting}</p>
        </div>
        <a className={styles.footerAsylum} href="https://theasylum.agency/" target="_blank" rel="noreferrer">
          {content.asylum}
        </a>
      </div>
      <div className={styles.footerBottom}>
        <span>unda.ai © {new Date().getFullYear()} · {content.rights}</span>
        <nav aria-label="Footer navigation">
          <a href="mailto:hello@unda.ai">{content.contact}</a>
          <a href={`/${locale}/privacy`}>{content.privacy}</a>
          <a href={`/${locale}/security`}>{content.security}</a>
          <a href={`/${locale}/terms`}>{content.terms}</a>
          <a href="https://www.linkedin.com/company/unda-ai/" target="_blank" rel="noreferrer">{content.linkedin}</a>
          <a href={`/${locale === "en" ? "ka" : "en"}`}>{locale === "en" ? "KA" : "EN"}</a>
        </nav>
      </div>
    </footer>
  );
}
