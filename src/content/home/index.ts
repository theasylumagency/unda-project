import type { Locale } from "@/lib/i18n";
import { en } from "./en";
import { ka } from "./ka";

export const homeContent = { en, ka } as const;

export function getHomeContent(locale: Locale) {
  return homeContent[locale];
}

export type { HomeContent } from "./types";
