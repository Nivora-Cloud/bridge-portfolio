import "./globals.css";
import "./nivora.css";
import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import Providers from "@/components/Providers";
import MarketingHeader from "@/components/marketing/MarketingHeader";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import { DEFAULT_LANG, isLang } from "@/lib/i18n/catalogue";
import { LANG_COOKIE, THEME_COOKIE } from "@/lib/cookies";
import { branding } from "@/lib/branding";
import { mstr } from "@/lib/i18n/marketing";
import { SITE_URL } from "@/lib/site";

const DESCRIPTION = "Nivora — software engineering portfolio and product development projects.";

export function generateMetadata(): Metadata {
  const title = `${branding.name} — ${branding.subtitle}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: DESCRIPTION,
    applicationName: branding.name,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      siteName: branding.name,
      title,
      description: DESCRIPTION,
      url: SITE_URL,
      locale: "tr_TR",
      alternateLocale: ["en_US"],
    },
    twitter: { card: "summary_large_image", title, description: DESCRIPTION },
    // Favicon + OG/Twitter images: app/icon.svg + app/opengraph-image.tsx (auto-injected).
  };
}

export const viewport: Viewport = {
  // Nivora parent-brand green.
  themeColor: "#2f6b4f",
};

export default async function RootLayout(
  {
    children,
  }: {
    children: React.ReactNode;
  }
) {
  const jar = await cookies();
  // SSR the right shell to avoid a theme/language flash. The cookie stores the
  // resolved theme (light/dark); default to dark to match the family.
  const initialTheme =
    jar.get(THEME_COOKIE)?.value === "light" ? "light" : "dark";
  const langCookie = jar.get(LANG_COOKIE)?.value;
  const initialLang = isLang(langCookie) ? langCookie : DEFAULT_LANG;

  // Organization JSON-LD — real, verifiable fields only (no ratings/reviews).
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: branding.name,
    url: SITE_URL,
    description: DESCRIPTION,
  };

  return (
    <html lang={initialLang} data-theme={initialTheme} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
        />
        <Providers initialTheme={initialTheme} initialLang={initialLang}>
          <a href="#main" className="mk-skip">
            {mstr(initialLang, "skip.content")}
          </a>
          {/* .mk provides the family's layout shell + the --mk-green / --mk-hero-grad
              scope the hero/orbs rely on. */}
          <div className="mk">
            <MarketingHeader />
            <main id="main">{children}</main>
            <MarketingFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
