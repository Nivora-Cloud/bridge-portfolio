"use client";

// Hero visual — the "one studio, five products" thesis as an image AND a second
// navigation surface: a central Nivora hub with the 5 products on a ring, each
// satellite tinted with its own accent, linked back to the hub by a faint line.
// The product nodes are real links (open the live product in a NEW TAB); the hub
// and the connecting lines stay decorative (aria-hidden). Pure CSS/SVG, no motion.
import BrandMark from "@/components/BrandMark";
import { MARKS } from "@/components/marks";
import { PROJECTS, productHref } from "@/lib/projects";
import { useI18n } from "@/components/I18nProvider";
import { mstr } from "@/lib/i18n/marketing";

// Pentagon node positions (percent of the square container), hub at the centre.
const POS = [
  { x: 50, y: 7 },
  { x: 90, y: 37 },
  { x: 74, y: 88 },
  { x: 26, y: 88 },
  { x: 10, y: 37 },
] as const;

export default function Constellation() {
  const { lang } = useI18n();
  // Only live products orbit the hub (keeps the clean 5-node pentagon; a "soon"
  // product has no live site to link to).
  const live = PROJECTS.filter((proj) => proj.status === "live");
  return (
    <div
      className="nv-constellation"
      role="group"
      aria-label={mstr(lang, "constellation.aria")}
    >
      <svg
        className="nv-constellation-lines"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {POS.map((p, i) => (
          <line key={i} x1={50} y1={50} x2={p.x} y2={p.y} />
        ))}
      </svg>

      {live.map((proj, i) => {
        const Mark = MARKS[proj.slug];
        const p = POS[i % POS.length];
        return (
          <a
            key={proj.slug}
            className="nv-node nv-node-link"
            href={productHref(proj, "constellation")}
            target="_blank"
            rel="noopener noreferrer"
            style={
              {
                left: `${p.x}%`,
                top: `${p.y}%`,
                ["--pa" as string]: proj.accent,
                ["--pa-d" as string]: proj.accentDark,
              } as React.CSSProperties
            }
            aria-label={`${proj.name} — ${mstr(lang, "card.open_live")}`}
            title={proj.name}
          >
            <Mark size={26} />
          </a>
        );
      })}

      <span className="nv-node nv-node-hub" title="Nivora" aria-hidden="true">
        <BrandMark size={40} />
      </span>
    </div>
  );
}
