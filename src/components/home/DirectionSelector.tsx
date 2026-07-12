"use client";

import { useCallback, useState } from "react";
import type { HomeContent } from "@/content/home";
import type { FinanceOperatorStatus } from "@/lib/config";
import { trackHomeEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";
import { socialOperatorUrl } from "@/lib/config";
import { ContactDialog } from "./ContactDialog";
import styles from "./home.module.css";

type DirectionSelectorProps = {
  content: HomeContent["directions"];
  contactContent: HomeContent["contact"];
  locale: Locale;
  financeStatus: FinanceOperatorStatus;
  financeUrl: string;
};

// Steps climb left-to-right in a gentle ascending staircase instead of
// sitting on one flat line — it reads as progress/build-up rather than a
// static list, and gives each step room to breathe.
const STEP_X_START = 6;
const STEP_X_END = 94;
const STEP_Y_START = 80;
const STEP_Y_END = 20;

function stepPoint(index: number, count: number) {
  const t = count > 1 ? index / (count - 1) : 0;
  return {
    x: STEP_X_START + (STEP_X_END - STEP_X_START) * t,
    y: STEP_Y_START + (STEP_Y_END - STEP_Y_START) * t,
  };
}

// Content strings already end with a "→"; pull it into its own element so
// it can slide on hover instead of sitting static as part of the text.
function CtaLabel({ text }: { text: string }) {
  const label = text.replace(/\s*→\s*$/, "");
  return (
    <>
      {label}
      <span className={styles.cardCtaArrow} aria-hidden="true">→</span>
    </>
  );
}

function MiniFlow({ steps, tone }: { steps: readonly string[]; tone: "social" | "finance" }) {
  const points = steps.map((_, index) => stepPoint(index, steps.length));
  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  const last = points[points.length - 1];
  const prev = points[points.length - 2] ?? points[0];
  const arrowAngle = (Math.atan2(last.y - prev.y, last.x - prev.x) * 180) / Math.PI;

  return (
    <div className={`${styles.miniFlow} ${styles[`miniFlow${tone[0].toUpperCase()}${tone.slice(1)}`]}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={linePath} />
      </svg>

      {points.map((p, index) => (
        <span
          key={`dot-${index}`}
          className={styles.miniFlowDot}
          aria-hidden="true"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        />
      ))}

      <span
        className={styles.miniFlowArrow}
        aria-hidden="true"
        style={{ left: `${last.x}%`, top: `${last.y}%`, transform: `translate(-50%, -50%) rotate(${arrowAngle}deg)` }}
      />

      <div className={styles.miniFlowNodes}>
        {steps.map((step, index) => {
          const p = points[index];
          return (
            <div
              key={step}
              className={styles.miniFlowNode}
              style={{ left: `${p.x}%`, top: `${p.y}%`, transform: "translate(-50%, -50%)" }}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step}</strong>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Custom Operator isn't one repeatable process like Social/Finance, so a
// step diagram doesn't fit it well — concrete examples let a visitor
// recognize their own situation faster than an abstract flow would.
function UseCasePanel({ intro, examples }: { intro: string; examples: readonly string[] }) {
  return (
    <div className={styles.useCasePanel}>
      <p className={styles.useCaseIntro}>{intro}</p>
      <div className={styles.useCaseChips}>
        {examples.map((example) => (
          <span className={styles.useCaseChip} key={example}>
            {example}
          </span>
        ))}
      </div>
    </div>
  );
}

export function DirectionSelector({
  content,
  contactContent,
  locale,
  financeStatus,
  financeUrl,
}: DirectionSelectorProps) {
  const [dialogInterest, setDialogInterest] = useState<"custom" | "finance" | null>(null);
  const closeDialog = useCallback(() => setDialogInterest(null), []);

  const openDialog = (interest: "custom" | "finance") => {
    trackHomeEvent(interest === "custom" ? "home_custom_operator_click" : "home_finance_operator_click");
    setDialogInterest(interest);
  };

  return (
    <section id="directions" className={styles.directionSection} aria-labelledby="directions-title">
      <div className={styles.directionIntro}>
        <p className={styles.sectionEyebrow}>{content.eyebrow}</p>
        <h2 id="directions-title">{content.title}</h2>
      </div>

      <div className={styles.cardStack}>
        <article id="custom" className={`${styles.operatorCard} ${styles.customCard}`}>
          <div className={styles.cardIndex}>01 — CUSTOM</div>
          <div className={styles.cardBody}>
            <div className={styles.cardCopy}>
              <h3>{content.custom.title}</h3>
              <p>{content.custom.description}</p>
              <button className={styles.cardCta} type="button" onClick={() => openDialog("custom")}>
                <CtaLabel text={content.custom.cta} />
              </button>
            </div>
            <UseCasePanel intro={content.custom.useCaseIntro} examples={content.custom.useCaseExamples} />
          </div>
        </article>

        <article className={`${styles.operatorCard} ${styles.socialCard}`}>
          <div className={styles.cardIndex}>02 — SOCIAL</div>
          <div className={styles.cardBody}>
            <div className={styles.cardCopy}>
              <h3>{content.social.title}</h3>
              <p>{content.social.description}</p>
              <a
                className={styles.cardCta}
                href={socialOperatorUrl}
                onClick={() => trackHomeEvent("home_social_operator_click")}
              >
                <CtaLabel text={content.social.cta} />
              </a>
            </div>
            <MiniFlow steps={content.social.steps} tone="social" />
          </div>
        </article>

        <article className={`${styles.operatorCard} ${styles.financeCard}`}>
          <div className={styles.cardIndex}>03 — FINANCE</div>
          <div className={styles.cardBody}>
            <div className={styles.cardCopy}>
              <div className={styles.cardTitleRow}>
                <h3>{content.finance.title}</h3>
                {financeStatus === "development" ? <span className={styles.developmentBadge}>{content.finance.development}</span> : null}
              </div>
              <p>{content.finance.description}</p>
              {financeStatus === "available" ? (
                <a
                  className={styles.cardCta}
                  href={financeUrl}
                  onClick={() => trackHomeEvent("home_finance_operator_click")}
                >
                  <CtaLabel text={content.finance.exploreCta} />
                </a>
              ) : (
                <button className={styles.cardCta} type="button" onClick={() => openDialog("finance")}>
                  <CtaLabel text={content.finance.discussCta} />
                </button>
              )}
            </div>
            <MiniFlow steps={content.finance.steps} tone="finance" />
          </div>
        </article>
      </div>

      {dialogInterest ? (
        <ContactDialog
          open
          interest={dialogInterest}
          locale={locale}
          content={contactContent}
          onClose={closeDialog}
        />
      ) : null}
    </section>
  );
}
