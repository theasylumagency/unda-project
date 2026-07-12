import type { UndaProduct } from "@/brand/brand-config";

export type OgImageInput = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  domain?: string;
  product?: UndaProduct;
};

export const OG_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const OG_TEXT_LIMITS = {
  eyebrow: 25,
  title: 65,
  subtitle: 110,
} as const;

export type ClampedOgText = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  titleSize: number;
};

export function normalizeOgText(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function clampOgText(value: string, limit: number): string {
  const normalized = normalizeOgText(value);

  if (normalized.length <= limit) {
    return normalized;
  }

  const withoutOverflow = normalized.slice(0, limit + 1);
  const lastSpace = withoutOverflow.lastIndexOf(" ");
  const candidate = lastSpace > Math.floor(limit * 0.65)
    ? withoutOverflow.slice(0, lastSpace)
    : normalized.slice(0, limit - 1);

  return `${candidate.trimEnd()}…`;
}

export function clampOgImageInput(input: OgImageInput): ClampedOgText {
  const normalizedTitle = normalizeOgText(input.title);
  const compactTitle = clampOgText(normalizedTitle, OG_TEXT_LIMITS.title);

  return {
    eyebrow: clampOgText(input.eyebrow, OG_TEXT_LIMITS.eyebrow),
    title: compactTitle,
    subtitle: input.subtitle ? clampOgText(input.subtitle, OG_TEXT_LIMITS.subtitle) : undefined,
    titleSize: normalizedTitle.length > 52 ? 60 : 70,
  };
}
