// Nivora bridge — i18n language primitives.
//
// All visible landing copy lives in ./marketing.ts (rendered via mstr/mlist).
// This module only declares the supported UI languages + a minimal translate()
// shim, so the generic I18nProvider (shared with the family) keeps working.
// Web portal UI = Türkçe (default) + English, matching the sibling products.

export const LANGUAGES = ["tr", "en"] as const;
export type Lang = (typeof LANGUAGES)[number];

export const LANGUAGE_NAMES: Record<Lang, string> = {
  tr: "Türkçe",
  en: "English",
};

export const DEFAULT_LANG: Lang = "tr";

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (LANGUAGES as readonly string[]).includes(value);
}

// The landing renders every string through marketing.ts (mstr/mlist), so this is
// only a key-fallback shim kept for the I18nProvider's generic t().
export function translate(_lang: Lang, key: string): string {
  return key;
}
