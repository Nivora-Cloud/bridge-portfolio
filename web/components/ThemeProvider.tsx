"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { THEME_COOKIE } from "@/lib/cookies";

export type ThemePref = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

const PREF_KEY = "nv_theme_pref";
const ONE_YEAR = 365 * 24 * 60 * 60;

function resolveTheme(pref: ThemePref): ResolvedTheme {
  if (pref === "system") {
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    return "dark";
  }
  return pref;
}

function readCookie(name: string): string {
  if (typeof document === "undefined") return "";
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : "";
}

const ThemeContext = createContext<{
  preference: ThemePref;
  resolved: ResolvedTheme;
  setPreference: (p: ThemePref) => void;
}>({ preference: "dark", resolved: "dark", setPreference: () => {} });

export function useTheme() {
  return useContext(ThemeContext);
}

export default function ThemeProvider({
  initialTheme,
  children,
}: {
  initialTheme: ResolvedTheme;
  children: React.ReactNode;
}) {
  const [preference, setPref] = useState<ThemePref>(initialTheme);
  const [resolved, setResolved] = useState<ResolvedTheme>(initialTheme);

  // On mount, recover the real preference: localStorage wins, else the cookie.
  useEffect(() => {
    let pref: ThemePref | null = null;
    try {
      const stored = localStorage.getItem(PREF_KEY);
      if (stored === "light" || stored === "dark" || stored === "system") {
        pref = stored;
      }
    } catch {
      /* ignore */
    }
    if (!pref) {
      const c = readCookie(THEME_COOKIE);
      if (c === "light" || c === "dark" || c === "system") pref = c;
    }
    if (pref) setPref(pref);
  }, []);

  // Apply the resolved theme on every preference change and react to OS changes.
  useEffect(() => {
    const apply = () => {
      const r = resolveTheme(preference);
      setResolved(r);
      document.documentElement.setAttribute("data-theme", r);
      try {
        localStorage.setItem(PREF_KEY, preference);
        document.cookie = `${THEME_COOKIE}=${r}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
      } catch {
        /* ignore */
      }
    };
    apply();

    if (preference === "system" && typeof window !== "undefined" && window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const handler = () => apply();
      mq.addEventListener?.("change", handler);
      return () => mq.removeEventListener?.("change", handler);
    }
  }, [preference]);

  const setPreference = useCallback((p: ThemePref) => setPref(p), []);

  return (
    <ThemeContext.Provider value={{ preference, resolved, setPreference }}>
      {children}
    </ThemeContext.Provider>
  );
}
