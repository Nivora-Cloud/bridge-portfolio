"use client";

import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import { mstr } from "@/lib/i18n/marketing";
import { NivoraHub } from "@/components/BrandMark";
import { MARKS } from "@/components/marks";
import { productHref, type Project } from "@/lib/projects";

// One portfolio card. A LIVE product is the whole-card click target and opens the
// product in a NEW TAB (Nivora stays open in the origin tab). A "soon" product has
// no live site yet, so its card is a non-interactive div (no link, "Yakında" badge,
// no domain shown) — we never link to an unbuilt/undecided address.
export default function ProjectCard({
  project,
  id,
  dimmed,
}: {
  project: Project;
  id?: string;
  dimmed?: boolean;
}) {
  const { lang } = useI18n();
  const Mark = MARKS[project.slug];
  const isLive = project.status === "live";
  const domain = project.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const className = `nv-card${dimmed ? " nv-dim" : ""}${isLive ? "" : " nv-card-soon"}`;
  const style = {
    ["--pa" as string]: project.accent,
    ["--pa-d" as string]: project.accentDark,
  } as React.CSSProperties;

  const body = (
    <>
      <div className="nv-card-top">
        <span className="nv-card-mark">
          <Mark size={24} />
        </span>
        <span className={`nv-status nv-status-${project.status}`}>
          {mstr(lang, isLive ? "status.live" : "status.soon")}
        </span>
      </div>

      <div className="nv-card-cat">{project.category[lang]}</div>
      <div className="nv-card-name">{project.name}</div>
      <p className="nv-card-desc">{project.tagline[lang]}</p>

      <div className="nv-card-tags">
        {project.hooks[lang].map((h) => (
          <span key={h} className="nv-card-tag">
            {h}
          </span>
        ))}
      </div>

      <div className="nv-card-foot">
        <span className="nv-card-domain">
          <NivoraHub size={13} />
          Nivora · {isLive ? domain : mstr(lang, "status.soon")}
        </span>
        {isLive && (
          <span className="nv-card-open">
            {mstr(lang, "card.open_live")}
            <ArrowUpRight size={15} className="nv-card-arrow" aria-hidden="true" />
          </span>
        )}
      </div>
    </>
  );

  if (!isLive) {
    return (
      <div id={id} className={className} style={style}>
        {body}
      </div>
    );
  }

  return (
    <a
      id={id}
      className={className}
      href={productHref(project, "card")}
      target="_blank"
      rel="noopener noreferrer"
      style={style}
      aria-label={`${project.name} — ${mstr(lang, "card.open_new_tab")}`}
    >
      {body}
    </a>
  );
}
