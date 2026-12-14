// Nivora portfolio — single source of truth.
//
// The products grid, the footer product column, and the hero constellation all
// render from this array. Each product carries its own accent (light + dark) so
// the cards are visually distinct while sharing one chassis; the warm four lead,
// GCN Vision (indigo, a separate stack) closes the grid as the deliberate outlier.
// Server Manager (internal DevOps tool, no public site) is intentionally NOT here.

export type ProjectStatus = "live" | "soon";
export type ProjectSlug =
  | "topluyasam"
  | "camflow"
  | "moola"
  | "fismasraf"
  | "gcnvision"
  | "mulka";

export interface Project {
  slug: ProjectSlug;
  name: string;
  category: { tr: string; en: string };
  sector: { tr: string; en: string }; // short label for the sector-selector chips
  tagline: { tr: string; en: string };
  hooks: { tr: string[]; en: string[] }; // scannable feature tags (kart etiketleri)
  url: string;
  accent: string; // light-theme --pa
  accentDark: string; // dark-theme --pa
  status: ProjectStatus;
}

export const PROJECTS: Project[] = [
  {
    slug: "topluyasam",
    name: "TopluYaşam",
    category: { tr: "Apartman & Site Yönetimi", en: "Apartment & HOA Management" },
    sector: { tr: "Apartman", en: "Property" },
    tagline: {
      tr: "Sitenizi ve apartmanınızı tek panelden yönetin — aidat, tahsilat ve şifresiz sakin portalı.",
      en: "Run your apartment complex from one panel — dues, collection and a password-free resident portal.",
    },
    hooks: {
      tr: ["Aidat & tahsilat", "Sakin portalı", "Şifresiz giriş"],
      en: ["Dues & collection", "Resident portal", "Password-free"],
    },
    url: "https://example.invalid",
    accent: "#c96442",
    accentDark: "#e8856b",
    status: "soon",
  },
  {
    slug: "camflow",
    name: "CampFlow",
    category: { tr: "Kamp & Karavan Tesisi", en: "Campsite & Caravan Parks" },
    sector: { tr: "Kamp", en: "Campsite" },
    tagline: {
      tr: "Tüm kamp tesislerinizi tek panelden yönetin — pasaport/kimlik OCR ile misafir kaydı.",
      en: "Run all your campsites from one panel — guest check-in with passport/ID OCR.",
    },
    hooks: {
      tr: ["Pasaport/kimlik OCR", "Misafir kaydı", "Yerel OCR"],
      en: ["Passport/ID OCR", "Guest check-in", "Local OCR"],
    },
    url: "https://example.invalid",
    accent: "#5a7d3c",
    accentDark: "#8fb466",
    status: "soon",
  },
  {
    slug: "moola",
    name: "Moola Event",
    category: { tr: "Etkinlik & Saha Masrafı", en: "Events & Field Expenses" },
    sector: { tr: "Etkinlik", en: "Event" },
    tagline: {
      tr: "Etkinliklerinizi ve saha masraflarınızı WhatsApp'tan tek panelden yönetin — davetiye, RSVP ve masraf.",
      en: "Run your events and field expenses from one panel over WhatsApp — invitations, RSVP and expenses.",
    },
    hooks: {
      tr: ["WhatsApp", "Davetiye & RSVP", "Saha masrafı"],
      en: ["WhatsApp", "Invitations & RSVP", "Field expenses"],
    },
    url: "https://example.invalid",
    accent: "#c68a2e",
    accentDark: "#e0b354",
    status: "soon",
  },
  {
    slug: "fismasraf",
    name: "FişAkış",
    category: { tr: "Fiş & Masraf (AI)", en: "Receipt & Expense (AI)" },
    sector: { tr: "Masraf", en: "Expense" },
    tagline: {
      tr: "Saha fişlerini WhatsApp'tan gönderin, yapay zekâ okusun, finans onaylasın — Excel'e hazır masraf kaydı.",
      en: "Send field receipts over WhatsApp, AI reads them, finance approves — clean records, ready for Excel.",
    },
    hooks: {
      tr: ["WhatsApp fişi", "AI okuma", "Finans onayı"],
      en: ["WhatsApp receipt", "AI reading", "Finance approval"],
    },
    url: "https://example.invalid",
    accent: "#8f4b63",
    accentDark: "#c589a0",
    status: "soon",
  },
  {
    slug: "gcnvision",
    name: "GCN Vision",
    category: { tr: "AI Şantiye / İnşaat Yönetimi", en: "AI Construction Management" },
    sector: { tr: "Şantiye", en: "Construction" },
    tagline: {
      tr: "Yapay zekâ destekli inşaat yönetimi — hakediş, ihale, saha denetimi ve maliyet analizi tek platformda.",
      en: "AI-powered construction management — progress payments, tenders, site audits and cost analysis in one platform.",
    },
    hooks: {
      tr: ["Hakediş & ihale", "Saha denetimi", "Maliyet analizi"],
      en: ["Progress & tenders", "Site audits", "Cost analysis"],
    },
    url: "https://example.invalid",
    accent: "#4f46b8",
    accentDark: "#8b83e0",
    status: "soon",
  },
  {
    slug: "mulka",
    name: "Mülka",
    category: { tr: "Gayrimenkul Kiralama & Satış", en: "Real Estate Rental & Sales" },
    sector: { tr: "Gayrimenkul", en: "Real estate" },
    tagline: {
      tr: "Emlak portföyü, ilan, kiralama, satış ve pazarlamayı tek panelde toplayacak — yakında.",
      en: "Property portfolio, listings, rentals, sales and marketing in one panel — coming soon.",
    },
    hooks: {
      tr: ["Portföy & ilan", "Kiralama & satış", "Talep eşleştirme"],
      en: ["Portfolio & listings", "Rentals & sales", "Lead matching"],
    },

    url: "https://example.invalid",
    accent: "#2f7d8f", // teal — mevcut 5 accent'ten ayrı
    accentDark: "#6cb3c2",
    status: "soon",
  },
];

// Outbound link with UTM so the product site's own analytics can attribute the
// bridge referral by placement (card / constellation / footer) and product —
// the bridge itself is backend-less and tracks nothing.
export function productHref(project: Project, medium: string): string {
  const u = new URL(project.url);
  u.searchParams.set("utm_source", "nivora-bridge");
  u.searchParams.set("utm_medium", medium);
  u.searchParams.set("utm_campaign", project.slug);
  return u.toString();
}
