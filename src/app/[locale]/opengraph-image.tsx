import { ImageResponse } from "next/og";
import { getHomeContent } from "@/content/home";
import { isLocale } from "@/lib/i18n";

export const alt = "unda.ai — AI Operators for Recurring Work";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const content = getHomeContent(locale);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: "72px 78px",
        background: "#f3f1ec",
        color: "#202321",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 27, fontWeight: 700 }}>
        <span>unda.ai</span>
        <span style={{ color: "#516b78", fontSize: 16, letterSpacing: 2 }}>AI OPERATOR PLATFORM</span>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 70 }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 710 }}>
          <span style={{ fontSize: 67, lineHeight: 1.02, letterSpacing: -3.5 }}>They don’t wait for instructions.</span>
          <span style={{ fontSize: 67, lineHeight: 1.02, letterSpacing: -3.5, color: "#516b78" }}>They keep your world moving.</span>
        </div>
        <div style={{ width: 260, padding: 22, border: "2px solid #516b78", display: "flex", flexDirection: "column", gap: 13 }}>
          <span style={{ fontSize: 13, letterSpacing: 1.4, color: "#66706b" }}>SOCIAL OPERATOR</span>
          <span style={{ fontSize: 22 }}>{content.opening.primaryOutcome}</span>
          <span style={{ fontSize: 15, color: "#516b78" }}>✓ {content.opening.secondaryOutcomes[0]}</span>
        </div>
      </div>
    </div>,
    size,
  );
}
