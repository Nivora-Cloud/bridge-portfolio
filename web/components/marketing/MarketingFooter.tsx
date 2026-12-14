"use client";

import { useI18n } from "../I18nProvider";
import { mstr } from "@/lib/i18n/marketing";
import { branding } from "@/lib/branding";
import { CONTACT, contactHref } from "@/lib/contact";
import { PROJECTS, productHref } from "@/lib/projects";
import BrandMark from "../BrandMark";

// Family footer: the Nivora wordmark + every product listed with its domain, so the
// ecosystem is reinforced on the way out. Legal pages are out of scope for v1, so
// the fourth column is real contact channels rather than dead links.
export default function MarketingFooter() {
  const { lang } = useI18n();
  const year = 2026;
  return (
    <footer className="mk-footer">
      <div className="mk-footer-inner">
        <div className="mk-footer-brand">
          <div className="mk-brand">
            <BrandMark size={26} />
            <span className="mk-brand-name">{branding.name}</span>
          </div>
          <p className="mk-footer-tagline">{mstr(lang, "footer.tagline")}</p>
        </div>

        <div className="mk-footer-col">
          <h4>{mstr(lang, "footer.products")}</h4>
          {PROJECTS.map((p) =>
            p.status === "live" ? (
              <a key={p.slug} href={productHref(p, "footer")} target="_blank" rel="noopener noreferrer">
                {p.name}
              </a>
            ) : (
              <span key={p.slug} className="mk-footer-soon">
                {p.name} · {mstr(lang, "status.soon")}
              </span>
            )
          )}
        </div>

        <div className="mk-footer-col">
          <h4>{mstr(lang, "footer.company")}</h4>
          <a href="/#why">{mstr(lang, "footer.about")}</a>
          <a href="/#approach">{mstr(lang, "nav.approach")}</a>
          <a href="/#products">{mstr(lang, "footer.products")}</a>
        </div>

        <div className="mk-footer-col">
          <h4>{mstr(lang, "footer.contact")}</h4>
          <a href={contactHref()}>{CONTACT.label}</a>
        </div>
      </div>
      <div className="mk-footer-bottom">
        © {year} {branding.name}. {mstr(lang, "footer.rights")}
      </div>
    </footer>
  );
}
