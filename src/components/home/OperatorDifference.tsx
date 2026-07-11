"use client";

import { useId, useMemo, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { HomeContent } from "@/content/home";
import { trackHomeEvent } from "@/lib/analytics";
import styles from "./home.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Radial loop geometry. The stage is treated as a 640x420 coordinate
// space (see .loopStage aspect-ratio in home.module.css); every position
// below is expressed as a percentage of that space so the SVG guides and
// the HTML label boxes always agree on where things sit.
const STAGE_W = 640;
const STAGE_H = 420;
const CENTER = { x: 320, y: 210 };
const RING_RX = 210;
const RING_RY = 126;
const LEADER_SCALE = 1.1;
const LABEL_SCALE = 1.2;
const ALIGN_THRESHOLD = 0.35;

function pointOnRing(angleDeg: number, scale: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CENTER.x + RING_RX * scale * Math.cos(rad),
    xPct: (100 * (CENTER.x + RING_RX * scale * Math.cos(rad))) / STAGE_W,
    y: CENTER.y + RING_RY * scale * Math.sin(rad),
    yPct: (100 * (CENTER.y + RING_RY * scale * Math.sin(rad))) / STAGE_H,
    cos: Math.cos(rad),
    sin: Math.sin(rad),
  };
}

function ringPath(startDeg: number, endDeg: number) {
  const start = pointOnRing(startDeg, 1);
  const end = pointOnRing(endDeg, 1);
  return `M ${start.x} ${start.y} A ${RING_RX} ${RING_RY} 0 0 1 ${end.x} ${end.y}`;
}

export function OperatorDifference({ content }: { content: HomeContent["difference"] }) {
  const rootRef = useRef<HTMLElement>(null);
  const markerId = useId().replace(/:/g, "");

  const loopNodes = useMemo(() => {
    const count = content.operatorSteps.length;
    return content.operatorSteps.map((step, index) => {
      const angle = -90 + (360 / count) * index;
      const ring = pointOnRing(angle, 1);
      const leader = pointOnRing(angle, LEADER_SCALE);
      const label = pointOnRing(angle, LABEL_SCALE);

      const hAlign = ring.cos > ALIGN_THRESHOLD ? "start" : ring.cos < -ALIGN_THRESHOLD ? "end" : "center";
      const vAlign = ring.sin < -ALIGN_THRESHOLD ? "bottom" : ring.sin > ALIGN_THRESHOLD ? "top" : "middle";

      const translateX = hAlign === "start" ? "0%" : hAlign === "end" ? "-100%" : "-50%";
      const translateY = vAlign === "top" ? "0%" : vAlign === "bottom" ? "-100%" : "-50%";
      const textAlign = hAlign === "start" ? "left" : hAlign === "end" ? "right" : "center";
      const alignItems = hAlign === "start" ? "flex-start" : hAlign === "end" ? "flex-end" : "center";

      return { step, index, ring, leader, label, translateX, translateY, textAlign, alignItems };
    });
  }, [content.operatorSteps]);

  // Short directional ticks placed in every other gap between nodes,
  // reading clockwise, to signal that this is a continuing cycle rather
  // than a fixed sequence with an end.
  const flowArcs = useMemo(() => {
    const count = loopNodes.length;
    const step = 360 / count;
    const arcs: string[] = [];
    for (let i = 0; i < count; i += 2) {
      const mid = -90 + step * i - step / 2;
      arcs.push(ringPath(mid - 7, mid + 7));
    }
    return arcs;
  }, [loopNodes.length]);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.35,
            onLeave: () => trackHomeEvent("home_operator_difference_complete"),
          },
        });

        timeline
          .from("[data-context-node]", { autoAlpha: 0.25, y: 14, stagger: 0.08 })
          .from("[data-operator-path]", { strokeDashoffset: 1000, duration: 1.2 }, 0.1)
          .from("[data-loop-step]", { autoAlpha: 0.32, stagger: 0.08 }, 0.35)
          .to("[data-memory-node]", { borderColor: "#516b78", duration: 0.3 }, 0.85);
      });
      return () => media.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id="platform" className={styles.differenceSection} aria-labelledby="difference-title">
      <div className={styles.differenceSticky}>
        <div className={styles.sectionIntro}>
          <div>
            <p className={styles.sectionEyebrow}>{content.eyebrow}</p>
            <h2 id="difference-title">{content.title}</h2>
          </div>
          <p>{content.explanation}</p>
        </div>

        <div className={styles.logicField}>
          <div className={styles.assistantLogic}>
            <div className={styles.logicHeading}>
              <span>01</span><strong>{content.assistantLabel}</strong>
            </div>
            <div className={styles.assistantSteps}>
              {content.assistantSteps.map((step, index) => (
                <div className={styles.logicNode} key={step}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{step}</strong>
                </div>
              ))}
              <span className={styles.waitingLine} aria-hidden="true" />
            </div>
          </div>

          <div className={styles.operatorLogic}>
            <div className={styles.logicHeading}>
              <span>02</span><strong>{content.operatorLabel}</strong>
            </div>
            <div className={styles.contextSources} data-context-node>
              <span>Brand brain</span><span>Priorities</span><span>Rules</span><span>Performance</span>
            </div>
            <div className={styles.operatorLoop}>
              <div className={styles.loopStage}>
                <svg viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} aria-hidden="true">
                  <defs>
                    <marker
                      id={`loop-arrow-${markerId}`}
                      viewBox="0 0 10 10"
                      refX="5.5"
                      refY="5"
                      markerWidth="4.2"
                      markerHeight="4.2"
                      orient="auto-start-reverse"
                    >
                      <path d="M0,0 L10,5 L0,10 Z" className={styles.loopArrowHead} />
                    </marker>
                  </defs>

                  <ellipse
                    className={styles.loopStructure}
                    cx={CENTER.x}
                    cy={CENTER.y}
                    rx={RING_RX}
                    ry={RING_RY}
                  />
                  <ellipse
                    data-operator-path
                    className={styles.loopActive}
                    cx={CENTER.x}
                    cy={CENTER.y}
                    rx={RING_RX}
                    ry={RING_RY}
                    pathLength="1000"
                    strokeDasharray="1000"
                  />

                  {flowArcs.map((d, i) => (
                    <path key={i} d={d} className={styles.loopArrow} markerEnd={`url(#loop-arrow-${markerId})`} />
                  ))}

                  {loopNodes.map((node) => (
                    <line
                      key={node.step}
                      x1={node.ring.x}
                      y1={node.ring.y}
                      x2={node.leader.x}
                      y2={node.leader.y}
                      className={styles.loopLeader}
                    />
                  ))}
                </svg>

                {loopNodes.map((node) => (
                  <span
                    key={`dot-${node.step}`}
                    className={styles.loopDot}
                    aria-hidden="true"
                    data-memory-dot={node.index === 6 ? "" : undefined}
                    data-optional-dot={node.index === 4 ? "" : undefined}
                    style={{ left: `${node.ring.xPct}%`, top: `${node.ring.yPct}%` }}
                  />
                ))}

                {loopNodes.map((node) => (
                  <div
                    className={styles.loopNode}
                    key={node.step}
                    data-loop-step
                    data-memory-node={node.index === 6 ? "" : undefined}
                    data-optional-step={node.index === 4 ? "" : undefined}
                    style={{
                      left: `${node.label.xPct}%`,
                      top: `${node.label.yPct}%`,
                      transform: `translate(${node.translateX}, ${node.translateY})`,
                      textAlign: node.textAlign as "left" | "right" | "center",
                      alignItems: node.alignItems,
                    }}
                  >
                    <span>{String(node.index + 1).padStart(2, "0")}</span>
                    <strong>{node.step}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.proofStatement}>
          <p><span>{content.proofLineOne}</span><strong>{content.proofLineTwo}</strong></p>
          <p>{content.coreDifference}</p>
        </div>
      </div>
    </section>
  );
}
