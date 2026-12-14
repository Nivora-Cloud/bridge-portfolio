"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useI18n } from "../I18nProvider";
import { useTheme } from "../ThemeProvider";
import { LANGUAGES, LANGUAGE_NAMES } from "@/lib/i18n/catalogue";
import { mstr } from "@/lib/i18n/marketing";
import { branding } from "@/lib/branding";
import { contactHref } from "@/lib/contact";
import BrandMark from "../BrandMark";

const NAV = [
  { id: "products", key: "nav.products" },
  { id: "approach", key: "nav.approach" },
  { id: "why", key: "nav.why" },
] as const;

// Public marketing header: transparent over the hero, gains a blurred background +
// shadow once scrolled; nav links smooth-scroll to sections; the active section is
// highlighted. Nivora has no app, so there is no login link — the single CTA is
// "İletişim" (mailto).
export default function MarketingHeader() {
  const { lang, setLang } = useI18n();
  const { resolved, setPreference } = useTheme();
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const langRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!langOpen) return;
    const h = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [langOpen]);

  // Scroll-state for the translucent → solid header transition.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  function onNavClick(e: React.MouseEvent, id: string) {
    setMenuOpen(false);
    const el = typeof document !== "undefined" ? document.getElementById(id) : null;
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActive(id);
    }
  }

  const navLinks = NAV.map((n) => (
    <a
      key={n.id}
      href={`/#${n.id}`}
      className={`mk-nav-link ${active === n.id ? "active" : ""}`}
      onClick={(e) => onNavClick(e, n.id)}
    >
      {mstr(lang, n.key)}
    </a>
  ));

  return (
    <header className="mk-header" data-scrolled={scrolled ? "true" : "false"}>
      <div className="mk-header-inner">
        <a href="/" className="mk-brand" aria-label={branding.name}>
          <BrandMark size={28} />
          <span className="mk-brand-name">{branding.name}</span>
        </a>

        <nav className="mk-nav">{navLinks}</nav>

        <div className="mk-header-right">
          <div className="lang-dd" ref={langRef}>
            <button
              type="button"
              className="lang-dd-btn"
              onClick={() => setLangOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={langOpen}
            >
              <span>{LANGUAGE_NAMES[lang]}</span>
              <ChevronDown size={14} />
            </button>
            {langOpen ? (
              <div className="lang-dd-menu mk-lang-menu" role="menu">
                {LANGUAGES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    className="lang-dd-item"
                    role="menuitemradio"
                    aria-checked={code === lang}
                    onClick={() => { setLang(code); setLangOpen(false); }}
                  >
                    <span>{LANGUAGE_NAMES[code]}</span>
                    {code === lang ? <Check size={14} className="lang-dd-check" /> : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            className="theme-btn"
            onClick={() => setPreference(resolved === "dark" ? "light" : "dark")}
            aria-label="Theme"
          >
            {resolved === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a href={contactHref()} className="mk-cta-quote">{mstr(lang, "cta.contact")}</a>

          <button
            type="button"
            className="mk-burger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="mk-mobile-menu">
          {navLinks}
          <a href={contactHref()} className="btn primary" onClick={() => setMenuOpen(false)}>
            {mstr(lang, "cta.contact")}
          </a>
        </div>
      ) : null}
    </header>
  );
}
