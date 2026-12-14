"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  DEFAULT_LANG,
  isLang,
  translate,
  type Lang,
} from "@/lib/i18n/catalogue";
import { LANG_COOKIE } from "@/lib/cookies";

const PREF_KEY = "nv_lang_pref";
const ONE_YEAR = 365 * 24 * 60 * 60;

const I18nContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}>({ lang: DEFAULT_LANG, setLang: () => {}, t: (k) => k });

export function useI18n() {
  return useContext(I18nContext);
}

/** Convenience hook returning just the translate function. */
export function useT() {
  return useContext(I18nContext).t;
}

export default function I18nProvider({
  initialLang,
  children,
}: {
  initialLang: Lang;
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  // On mount, prefer a locally chosen language over the SSR default.
  useEffect(() => {
    try {
      const stored = localStorage.getItem(PREF_KEY);
      if (isLang(stored)) setLangState(stored);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(PREF_KEY, lang);
      document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
    } catch {
      /* ignore */
    }
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const t = useCallback((key: string) => translate(lang, key), [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}
