"use client";

import ThemeProvider, { type ResolvedTheme } from "./ThemeProvider";
import I18nProvider from "./I18nProvider";
import type { Lang } from "@/lib/i18n/catalogue";

// Client-side context wrapper composed once at the root so theme + language are
// available to every component. The landing has no toasts/app-shell, so this is
// just Theme + I18n.
export default function Providers({
  initialTheme,
  initialLang,
  children,
}: {
  initialTheme: ResolvedTheme;
  initialLang: Lang;
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider initialTheme={initialTheme}>
      <I18nProvider initialLang={initialLang}>{children}</I18nProvider>
    </ThemeProvider>
  );
}
