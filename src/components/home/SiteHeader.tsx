"use client";

import { useEffect, useState } from "react";
import type { HomeContent } from "@/content/home";
import { trackHomeEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";
import { asylumAgencyUrl } from "@/lib/config";
import styles from "./home.module.css";

type SiteHeaderProps = {
  content: HomeContent["navigation"];
  locale: Locale;
  loginUrl: string;
};

export function SiteHeader({ content, locale, loginUrl }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const otherLocale = locale === "en" ? "ka" : "en";

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const changeLocale = () => trackHomeEvent("home_locale_change");

  return (
    <header className={styles.siteHeader}>
      <div className={styles.headerInner}>
        <a className={styles.wordmark} href={`/${locale}`} aria-label="unda.pro home">
          unda<span>.</span>pro
        </a>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          <a href="#directions">{content.operators}</a>
          <a href="#platform">{content.platform}</a>
          <a href="#custom">{content.custom}</a>
          <a
            href={asylumAgencyUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackHomeEvent("home_asylum_click")}
          >
            {content.asylum}
          </a>
          <a className={styles.localeLink} href={`/${otherLocale}`} hrefLang={otherLocale} onClick={changeLocale}>
            {locale === "en" ? "KA" : "EN"}
          </a>
          <a href={loginUrl}>{content.login}</a>
        </nav>

        <div className={styles.mobileActions}>
          <a className={styles.localeLink} href={`/${otherLocale}`} hrefLang={otherLocale} onClick={changeLocale}>
            {locale === "en" ? "KA" : "EN"}
          </a>
          <button
            className={styles.menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? content.close : content.menu}</span>
            <span className={styles.menuGlyph} aria-hidden="true">{menuOpen ? "×" : "="}</span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`${styles.mobileNav} ${menuOpen ? styles.mobileNavOpen : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <a href="#directions" onClick={closeMenu}>{content.operators}</a>
        <a href="#platform" onClick={closeMenu}>{content.platform}</a>
        <a href="#custom" onClick={closeMenu}>{content.custom}</a>
        <a href={asylumAgencyUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>
          {content.asylum}
        </a>
        <a href={loginUrl} onClick={closeMenu}>{content.login}</a>
      </nav>
    </header>
  );
}
