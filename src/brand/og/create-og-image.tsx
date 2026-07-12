/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { BRAND_CONFIG, getBrandConfig } from "@/brand/brand-config";
import { clampOgImageInput, OG_SIZE, type OgImageInput } from "@/brand/og/og-types";

let cachedPrimaryMark: Promise<string> | undefined;

async function getPrimaryMarkDataUrl(): Promise<string> {
  cachedPrimaryMark ??= readFile(
    join(process.cwd(), "public/brand/logo/unda-editorial-beam-primary.png"),
    "base64",
  ).then((data) => `data:image/png;base64,${data}`);

  return cachedPrimaryMark;
}

function SignalField({ accent }: { accent: string }) {
  const dots = Array.from({ length: 56 }, (_, index) => (
    <div
      key={index}
      style={{
        width: 5,
        height: 5,
        borderRadius: 5,
        background: accent,
        opacity: index % 5 === 0 ? 0.75 : 0.23,
      }}
    />
  ));

  return (
    <div
      style={{
        position: "absolute",
        left: 74,
        bottom: 64,
        width: 226,
        display: "flex",
        flexWrap: "wrap",
        gap: 11,
      }}
    >
      {dots}
    </div>
  );
}

export async function createOgImage(input: OgImageInput): Promise<ImageResponse> {
  const productConfig = input.product ? BRAND_CONFIG[input.product] : getBrandConfig();
  const text = clampOgImageInput(input);
  const domain = input.domain ?? productConfig.domain;
  const markSrc = await getPrimaryMarkDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#000000",
          color: "#F4F0E8",
          fontFamily: "Georgia, Times New Roman, serif",
          overflow: "hidden",
        }}
      >
        <SignalField accent={productConfig.accent} />
        <div
          style={{
            position: "absolute",
            left: 74,
            top: 66,
            right: 420,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              color: productConfig.accent,
              fontFamily: "Arial, sans-serif",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 0,
            }}
          >
            <span>{text.eyebrow}</span>
            <span
              style={{
                width: 112,
                height: 2,
                background: productConfig.accent,
              }}
            />
          </div>
          <div
            style={{
              marginTop: 54,
              maxWidth: 710,
              display: "flex",
              flexDirection: "column",
              fontSize: text.titleSize,
              lineHeight: 0.98,
              fontWeight: 700,
              letterSpacing: 0,
            }}
          >
            {text.title}
          </div>
          {text.subtitle ? (
            <div
              style={{
                marginTop: 28,
                maxWidth: 670,
                display: "flex",
                color: "#CFCBC2",
                fontFamily: "Arial, sans-serif",
                fontSize: 31,
                lineHeight: 1.18,
                letterSpacing: 0,
              }}
            >
              {text.subtitle}
            </div>
          ) : null}
        </div>
        <img
          alt=""
          src={markSrc}
          width={292}
          height={292}
          style={{
            position: "absolute",
            right: 82,
            top: 142,
            objectFit: "contain",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 80,
            bottom: 58,
            color: productConfig.accent,
            fontFamily: "Arial, sans-serif",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 0,
          }}
        >
          {domain}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
