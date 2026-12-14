"use client";

import { useState } from "react";
import {
  Layers,
  Server,
  Sparkles,
  ShieldCheck,
  Users,
  MonitorSmartphone,
  Zap,
  ArrowUpRight,
} from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import { mstr, mlist } from "@/lib/i18n/marketing";
import { contactHref } from "@/lib/contact";
import { PROJECTS, productHref } from "@/lib/projects";
import Reveal from "@/components/marketing/Reveal";
import WordRotate from "@/components/marketing/WordRotate";
import Constellation from "@/components/marketing/Constellation";
import ProjectCard from "@/components/marketing/ProjectCard";

const TRUST = [
  { icon: Layers, k: "trust.products" },
  { icon: Server, k: "trust.infra" },
  { icon: Users, k: "trust.design" },
  { icon: ShieldCheck, k: "trust.kvkk" },
] as const;

const APPROACH = [
  { icon: Layers, k: "f1" },
  { icon: Users, k: "f2" },
  { icon: ShieldCheck, k: "f3" },
  { icon: Zap, k: "f4" },
] as const;

const WHY = [
  { icon: ShieldCheck, k: "b1" },
  { icon: Users, k: "b2" },
  { icon: MonitorSmartphone, k: "b3" },
  { icon: Sparkles, k: "b4" },
] as const;


export default function LandingPage() {
  const { lang } = useI18n();
  const [activeSector, setActiveSector] = useState<string>("all");
  const selectSector = (slug: string) => {
    setActiveSector(slug);
    const el = document.getElementById(slug);
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };

  return (
    <div className="nv-page">
      {/* Hero — above the fold, orbs carry the motion (not Reveal-wrapped) */}
      <section className="mk-hero mk-hero-lg">
        <div className="mk-orbs" aria-hidden="true">
          <span className="mk-orb mk-orb-1 mk-orb-green" />
          <span className="mk-orb mk-orb-2" />
          <span className="mk-orb mk-orb-3 nv-orb-amber" />
        </div>
        <div className="mk-hero-inner">
          <span className="mk-badge">{mstr(lang, "hero.badge")}</span>
          <h1 className="mk-hero-title">
            {mstr(lang, "hero.title_pre")}{" "}
            <WordRotate words={mlist(lang, "hero.rotate")} />{" "}
            {mstr(lang, "hero.title_post")}
          </h1>
          <p className="mk-hero-sub">{mstr(lang, "hero.subtitle")}</p>
          <div className="mk-hero-cta">
            <a href="#products" className="btn primary mk-btn-lg">
              {mstr(lang, "hero.cta_primary")}
            </a>
            <a href={contactHref()} className="btn secondary mk-btn-lg">
              {mstr(lang, "hero.cta_secondary")}
            </a>
          </div>
          <div className="mk-trust">
            {TRUST.map(({ icon: Icon, k }) => (
              <span key={k} className="mk-trust-item">
                <Icon size={16} /> {mstr(lang, k)}
              </span>
            ))}
          </div>
        </div>
        <div className="nv-hero-visual">
          <Constellation />
        </div>
      </section>

      {/* Products grid — the centerpiece (vitrinin ödülü, hero'nun hemen altında) */}
      <section id="products" className="mk-section">
        <Reveal className="mk-section-head">
          <h2>{mstr(lang, "products.title")}</h2>
          <p>{mstr(lang, "products.sub")}</p>
        </Reveal>
        <div className="nv-sectors" role="group" aria-label={mstr(lang, "sectors.aria")}>
          <button
            type="button"
            className={`nv-sector${activeSector === "all" ? " is-active" : ""}`}
            aria-pressed={activeSector === "all"}
            onClick={() => setActiveSector("all")}
          >
            {mstr(lang, "sectors.all")}
          </button>
          {PROJECTS.map((p) => (
            <button
              key={p.slug}
              type="button"
              className={`nv-sector${activeSector === p.slug ? " is-active" : ""}`}
              aria-pressed={activeSector === p.slug}
              onClick={() => selectSector(p.slug)}
              style={
                {
                  ["--pa" as string]: p.accent,
                  ["--pa-d" as string]: p.accentDark,
                } as React.CSSProperties
              }
            >
              {p.sector[lang]}
            </button>
          ))}
        </div>
        <div className="nv-grid">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60}>
              <ProjectCard
                project={p}
                id={p.slug}
                dimmed={activeSector !== "all" && activeSector !== p.slug}
              />
            </Reveal>
          ))}
        </div>
        <Reveal className="nv-grid-caption" as="p">
          {mstr(lang, "products.caption")}
        </Reveal>
      </section>

      {/* Products at a glance — compact factual comparison (no price/metrics/claims) */}
      <section className="mk-section nv-compare-section">
        <Reveal className="mk-section-head">
          <h2>{mstr(lang, "compare.title")}</h2>
        </Reveal>
        <Reveal className="nv-compare-wrap" as="div">
          <table className="nv-compare">
            <thead>
              <tr>
                <th>{mstr(lang, "compare.h_sector")}</th>
                <th>{mstr(lang, "compare.h_product")}</th>
                <th>{mstr(lang, "compare.h_highlight")}</th>
                <th>{mstr(lang, "compare.h_status")}</th>
                <th>{mstr(lang, "compare.h_site")}</th>
              </tr>
            </thead>
            <tbody>
              {PROJECTS.map((p) => (
                <tr key={p.slug}>
                  <td>{p.sector[lang]}</td>
                  <td className="nv-compare-name">{p.name}</td>
                  <td>{p.hooks[lang][0]}</td>
                  <td>
                    <span className={`nv-status nv-status-${p.status}`}>
                      {mstr(lang, p.status === "live" ? "status.live" : "status.soon")}
                    </span>
                  </td>
                  <td>
                    {p.status === "live" ? (
                      <a
                        className="nv-compare-link"
                        href={productHref(p, "compare")}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {mstr(lang, "card.open_live")}
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="nv-compare-soon">{mstr(lang, "status.soon")}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      {/* Approach — how Nivora builds */}
      <section id="approach" className="mk-section">
        <Reveal className="mk-section-head">
          <span className="mk-badge nv-badge-green">{mstr(lang, "approach.tag")}</span>
          <h2>{mstr(lang, "approach.title")}</h2>
          <p>{mstr(lang, "approach.sub")}</p>
        </Reveal>
        <Reveal className="nv-process" as="ol">
          {mlist(lang, "process.steps").map((s, i) => (
            <li key={s} className="nv-process-step">
              <span className="nv-process-num">{i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </Reveal>
        <div className="mk-features">
          {APPROACH.map(({ icon: Icon, k }, i) => (
            <Reveal key={k} delay={i * 60} className="card mk-feature nv-feature-green">
              <span className="mk-feature-icon nv-feature-icon-green">
                <Icon size={20} />
              </span>
              <h3>{mstr(lang, `approach.${k}.t`)}</h3>
              <p>{mstr(lang, `approach.${k}.d`)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why Nivora / trust */}
      <section id="why" className="mk-section mk-why">
        <div className="mk-why-grid">
          <Reveal className="mk-why-copy" variant="left">
            <span className="mk-badge nv-badge-green">{mstr(lang, "why.tag")}</span>
            <h2>{mstr(lang, "why.title")}</h2>
            <blockquote className="mk-quote nv-quote-green">
              {mstr(lang, "why.quote")}
            </blockquote>
            <h3 className="nv-principles-title">{mstr(lang, "principles.title")}</h3>
            <ul className="nv-points nv-principles">
              {mlist(lang, "principles.points").map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <p className="nv-principles-note">{mstr(lang, "principles.note")}</p>
          </Reveal>
          <Reveal className="mk-trust-grid" variant="right">
            {WHY.map(({ icon: Icon, k }) => (
              <div key={k} className="mk-trust-card">
                <span className="mk-trust-card-icon">
                  <Icon size={18} />
                </span>
                <h4>{mstr(lang, `why.${k}.t`)}</h4>
                <p>{mstr(lang, `why.${k}.d`)}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* FAQ — transparent, honest; native details/summary (JS-free, keyboard/SR ready) */}
      <section id="faq" className="mk-section">
        <Reveal className="mk-section-head">
          <span className="mk-badge nv-badge-green">{mstr(lang, "faq.tag")}</span>
          <h2>{mstr(lang, "faq.title")}</h2>
        </Reveal>
        <Reveal className="nv-faq" as="div">
          {[1, 2, 3, 4, 5].map((n) => (
            <details key={n} className="nv-faq-item">
              <summary>{mstr(lang, `faq.q${n}`)}</summary>
              <p>{mstr(lang, `faq.a${n}`)}</p>
            </details>
          ))}
        </Reveal>
      </section>

      {/* Final CTA */}
      <section className="mk-final">
        <div className="mk-orbs" aria-hidden="true">
          <span className="mk-orb mk-orb-1 mk-orb-green" />
          <span className="mk-orb mk-orb-2" />
          <span className="mk-orb mk-orb-3 nv-orb-amber" />
        </div>
        <h2>{mstr(lang, "final.title")}</h2>
        <p>{mstr(lang, "final.sub")}</p>
        <div className="mk-hero-cta">
          <a href={contactHref()} className="btn primary mk-btn-lg">
            {mstr(lang, "final.cta")}
          </a>
          <a href="#products" className="btn secondary mk-btn-lg">
            {mstr(lang, "hero.cta_primary")}
          </a>
        </div>
      </section>
    </div>
  );
}
