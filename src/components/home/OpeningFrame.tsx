"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import type { HomeContent } from "@/content/home";
import { trackHomeEvent } from "@/lib/analytics";
import styles from "./home.module.css";

gsap.registerPlugin(useGSAP);

const toolMarks = ["f", "◎", "G", "in"] as const;
const modelMarks = ["GPT", "C", "G", "11"] as const;

export function OpeningFrame({ content }: { content: HomeContent["opening"] }) {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const entry = gsap.timeline({ defaults: { ease: "power2.out" } });
        entry
          .from("[data-opening-copy]", { autoAlpha: 0, y: 10, duration: 0.65 })
          .from("[data-source-cluster]", { autoAlpha: 0.35, x: -8, stagger: 0.12, duration: 0.4 }, 0.24)
          .from("[data-trigger]", { autoAlpha: 0.35, y: -5, duration: 0.3 }, 0.34)
          .from("[data-active-path]", { strokeDashoffset: 1000, duration: 0.95 }, 0.48)
          .from("[data-operator-node]", { autoAlpha: 0.4, duration: 0.4 }, 0.72)
          .from("[data-operator-step]", { autoAlpha: 0.25, y: 4, stagger: 0.06, duration: 0.24 }, 0.9)
          .from("[data-primary-outcome]", { autoAlpha: 0.25, x: 7, duration: 0.4 }, 1.18)
          .from("[data-secondary-outcome]", { autoAlpha: 0.25, y: 5, stagger: 0.1, duration: 0.28 }, 1.36)
          .from("[data-continuation]", { scaleY: 0, transformOrigin: "top", duration: 0.45 }, 1.55);

        const ambient = gsap.timeline({ repeat: -1, repeatDelay: 8.5, paused: document.hidden });
        ambient
          .fromTo("[data-signal]", { autoAlpha: 0.25, scale: 0.7 }, {
            autoAlpha: 1,
            scale: 1.35,
            duration: 0.55,
            ease: "power2.out",
          })
          .to("[data-signal]", { autoAlpha: 0.35, scale: 1, duration: 0.5 });

        const handleVisibility = () => ambient.paused(document.hidden);
        document.addEventListener("visibilitychange", handleVisibility);
        return () => document.removeEventListener("visibilitychange", handleVisibility);
      });

      return () => media.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} className={styles.openingFrame} aria-labelledby="opening-title">
      <div className={styles.openingGrid}>
        <div className={styles.openingCopy} data-opening-copy>
          <p className={styles.functionalAnchor}>{content.functionalAnchor}</p>
          <h1 id="opening-title" className={styles.openingTitle}>
            <span>{content.doctrineLineOne}</span>
            <span>{content.doctrineLineTwo}</span>
          </h1>
          <div className={styles.orientationMark} aria-hidden="true">
            <span>01</span><span>Operator platform</span>
          </div>
        </div>

        <div className={styles.workflowWrap}>
          <p className={styles.diagramEyebrow}>{content.exampleLabel}
            {content.exampleLabelLink && <a href="https://social.unda.pro/">{content.exampleLabelLink}</a>}
          </p>
          <div
            className={styles.workflowDiagram}
            role="img"
            aria-label={`${content.trigger}. ${content.toolsLabel}: ${content.tools.join(", ")}. ${content.modelsLabel}: ${content.models.join(", ")}. ${content.operator}: ${content.operatorMode}. ${content.primaryOutcome}. ${content.secondaryOutcomes.join(". ")}.`}
          >
            <svg className={styles.workflowPaths} viewBox="0 0 900 620" aria-hidden="true">
              <g className="workflow-root">
                <path className={styles.structuralPath} d="M266 172 H325 V280 H350" />
                <path className={styles.structuralPath} d="M266 448 H325 V350 H350" />
                <path className={styles.structuralPath} d="M485 105 V205" />
                <path className={styles.structuralPath} d="M630 312 H670" />
                <path className={styles.structuralPath} d="M785 510 V620" />
                <path
                  data-active-path
                  className={styles.activePath}
                  pathLength="1000"
                  strokeDasharray="1000"
                  d="M266 172 H325 V280 H350 M266 448 H325 V350 H350 M485 105 V205 M630 312 H670 M785 510 V620"
                />
                <circle className={styles.connectionPort} cx="325" cy="280" r="4" />
                <circle className={styles.connectionPort} cx="325" cy="350" r="4" />
                <circle className={styles.connectionPort} cx="630" cy="312" r="4" />
              </g>
            </svg>

            <div className={`${styles.sourceCluster} ${styles.toolsCluster}`} data-source-cluster>
              <div className={styles.clusterHeading}>
                <span className={styles.clusterIndex}>01</span>
                <div>
                  <strong>{content.toolsLabel}</strong>
                  <span>{content.toolsDescription}</span>
                </div>
              </div>
              <div className={styles.integrationGrid}>
                {content.tools.map((tool, index) => (
                  <div className={styles.integrationChip} key={tool}>
                    <span className={styles.integrationMark} aria-hidden="true">{toolMarks[index]}</span>
                    <span>{tool}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`${styles.sourceCluster} ${styles.modelsCluster}`} data-source-cluster>
              <div className={styles.clusterHeading}>
                <span className={styles.clusterIndex}>02</span>
                <div>
                  <strong>{content.modelsLabel}</strong>
                  <span>{content.modelsDescription}</span>
                </div>
              </div>
              <div className={styles.modelGrid}>
                {content.models.map((model, index) => (
                  <div className={styles.modelChip} key={model}>
                    <span className={styles.modelMark} aria-hidden="true">{modelMarks[index]}</span>
                    <span>{model}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.triggerNode} data-trigger>
              <span className={styles.statusMarker} aria-hidden="true" />
              <span className={styles.systemLabel}>{content.trigger}</span>
              <strong>{content.event}</strong>
            </div>

            <div className={styles.operatorCore} data-operator-node>
              <div className={styles.operatorHeader}>
                <span className={styles.systemLabel}>AI OPERATOR</span>
                <span className={styles.operatorState}><i data-signal /> Active</span>
              </div>
              <strong className={styles.operatorName}>{content.operator}</strong>
              <div className={styles.operatorSteps}>
                {content.operatorMode.split(" · ").map((step, index) => (
                  <span key={step} data-operator-step>
                    <i>{String(index + 1).padStart(2, "0")}</i>{step}
                  </span>
                ))}
              </div>
              <span className={styles.controlLabel}>◇ {content.controlLabel}</span>
            </div>

            <div className={styles.outcomePanel} data-primary-outcome>
              <div className={styles.outcomeHeader}>
                <span className={styles.systemLabel}>WEEKLY OUTPUT</span>
                <span className={styles.completeMark} aria-hidden="true">✓</span>
              </div>
              <strong className={styles.primaryOutcome}>{content.primaryOutcome}</strong>
              <div className={styles.secondaryOutcomeList}>
                <div data-secondary-outcome>
                  <span>REVIEW</span>
                  <strong>{content.secondaryOutcomes[0]}</strong>
                </div>
                <div data-secondary-outcome>
                  <span>PUBLISH</span>
                  <strong>{content.secondaryOutcomes[1]}</strong>
                </div>
              </div>
            </div>
          </div>
          <a
            className={styles.scrollInvitation}
            href="#platform"
            onClick={() => trackHomeEvent("home_workflow_follow")}
          >
            {content.scrollLabel}
          </a>
          <span className={styles.continuationLine} data-continuation aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
