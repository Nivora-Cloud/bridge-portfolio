// Nivora landing copy — kept separate from the language primitives (catalogue.ts).
// Provided in tr (default) + en; any missing key falls back to English via mraw().
// The whole landing renders through mstr()/mlist(), so there is no hardcoded
// visible text in the components.
//
// Portfolio copy: development stages are not production claims.
import type { Lang } from "./catalogue";

type MVal = string | string[];

export const MARKETING_STRINGS: Partial<Record<Lang, Record<string, MVal>>> = {
  tr: {
    // Header / nav
    "nav.products": "Projeler",
    "nav.approach": "Yaklaşım",
    "nav.why": "Neden Nivora",
    "nav.contact": "İletişim",
    "cta.contact": "GitHub profili",

    // Hero
    "hero.badge": "Yazılım mühendisliği portföyü",
    "hero.title_pre": "Nivora —",
    "hero.rotate": ["apartman", "kamp", "etkinlik", "masraf", "şantiye"],
    "hero.title_post": "yönetimi için yazılım geliştirme çalışmaları.",
    "hero.subtitle":
      "Farklı sektörlere yönelik iş yazılımı, otomasyon ve mühendislik projeleri. Projeler farklı geliştirme aşamalarındadır; ticari kullanıma hazır oldukları iddia edilmez.",
    "hero.cta_primary": "Projeleri keşfet",
    "hero.cta_secondary": "GitHub profili",
    "trust.products": "Yazılım projeleri",
    "trust.infra": "Farklı sektörler",
    "trust.design": "Mühendislik portföyü",
    "trust.kvkk": "Veri koruma tasarım hedefi",

    // "One structure" narrative band — artık sayfada RENDER EDİLMİYOR (page.tsx'ten
    // kaldırıldı; bağ hikâyesi hero constellation'da görsel olarak var). String'ler
    // ileride yeniden kullanılabilir diye korunuyor.
    "struct.tag": "Ortak mühendislik temeli",
    "struct.title": "Farklı sektörlere yönelik odaklı projeler.",
    "struct.sub":
      "Projeler ortak tasarım ve mühendislik yaklaşımlarını araştırır.",
    "struct.points": ["Sektöre odaklı iş akışları","Farklı geliştirme aşamaları","Ortak tasarım ve altyapı yaklaşımı"],
    "struct.diagram_core": "Ortak temel",
    "struct.diagram_layers": ["Tasarım sistemi", "Kimlik & faturalama", "Altyapı & KVKK"],

    // Products grid
    "products.title": "Nivora projeleri",
    "products.sub": "Farklı sektörlere yönelik geliştirme çalışmaları ve prototipler.",
    "products.caption": "Bu portföy üretim veya ticari erişim iddiasında bulunmaz.",
    "sectors.all": "Tümü",
    "sectors.aria": "Sektöre göre filtrele",
    "status.live": "Yayınlandı",
    "status.soon": "Geliştirme",
    "card.open_new_tab": "yeni sekmede aç",
    "card.open_live": "Ürüne git",
    "constellation.aria": "Ürünlere hızlı erişim",

    // Approach / how we build
    "approach.tag": "Nasıl kuruyoruz",
    "approach.title": "Ortak bir temel — bu size ne kazandırır?",
    "approach.sub":
      "Ortak tasarım, entegrasyon ve altyapı bileşenleri farklı projelerde yeniden kullanılabilir.",
    "approach.f1.t": "Tanıdık arayüz",
    "approach.f1.d": "Bir üründen diğerine geçtiğinizde yeniden öğrenmezsiniz — arayüz tanıdık gelir.",
    "approach.f2.t": "Ortak mühendislik yaklaşımı",
    "approach.f2.d": "İş akışları, kullanılabilirlik ve sürdürülebilirlik önceliklidir.",
    "approach.f3.t": "Veri koruma tasarımı",
    "approach.f3.d": "Gizlilik ve güvenlik tasarım hedefleridir; mevzuat uyumu sertifikalandırılmamıştır.",
    "approach.f4.t": "Öğrenilenin üstüne inşa",
    "approach.f4.d": "Olgunlaşan ortak bir çekirdek sayesinde yeni bir sektöre başlamak sıfırdan başlamak değildir.",

    // Why Nivora / trust
    "why.tag": "Neden Nivora",
    "why.title": "Problem odaklı yazılım geliştirme",
    "why.quote":
      "Bu portföy iş problemlerini, mühendislik kararlarını ve geliştirme çalışmalarını gösterir.",
    "why.b1.t": "Veri koruma hedefleri",
    "why.b1.d": "Hassas veriler için kontrollü veri işleme tasarımı hedeflenir.",
    "why.b2.t": "İş problemlerine odaklanma",
    "why.b2.d": "Yazılım iş akışlarını sadeleştirmeyi amaçlar.",
    "why.b3.t": "Geliştirme projeleri",
    "why.b3.d": "Projeler farklı olgunluk aşamalarındadır.",
    "why.b4.t": "Sürekli geliştirme",
    "why.b4.d": "Ürünler ortak bir temel üzerinde birlikte olgunlaşır — bir üründeki iyileştirme diğerlerine de geçer.",

    // Principles / manifesto (dürüstlüğü markaya çeviren tek blok)
    "principles.title": "İlkelerimiz",
    "principles.points": ["Doğrulanmamış metrik veya üretim iddiası yok","Sadelik ve anlaşılabilirlik","Yeniden kullanılabilir mühendislik bileşenleri","Sürekli öğrenme"],
    "principles.note":
      "Bu vitrin proje kapsamını anlatır; ticari veya canlı servis taahhüdü değildir.",

    // Process band (nasıl çalışıyoruz — taze copy, "aynılık" diriltmeden)
    "process.tag": "Nasıl çalışıyoruz",
    "process.title": "Fikirden yazılım prototipine",
    "process.steps": ["İş problemini analiz et","Odaklı bir çözüm tasarla","Geliştir ve doğrula","Sonuçlardan öğren"],

    // FAQ — şeffaf mini-SSS (sınırı önden itiraf)
    "faq.tag": "SSS",
    "faq.title": "Sık sorulanlar",
    "faq.q1": "Nivora'nın kendi paneli veya uygulaması var mı?",
    "faq.a1": "Hayır. Bu sayfa mühendislik projelerinin bir portföyüdür.",
    "faq.q2": "Projeler üretimde mi?",
    "faq.a2": "Projeler farklı geliştirme aşamalarındadır. Canlı servis veya ticari erişim doğrulanmamıştır.",
    "faq.q3": "Bu site benden veri topluyor mu?",
    "faq.a3": "Bu portföyde iletişim formu yoktur; tema ve dil tercihleri cihazda saklanabilir.",
    "faq.q4": "Bu bir ticari hizmet mi?",
    "faq.a4": "Bu sürüm mühendislik portföyü olarak hazırlanmıştır.",
    "faq.q5": "Projeleri nereden inceleyebilirim?",
    "faq.a5": "Yayınlanan kaynak kodları GitHub profili üzerinden inceleyebilirsiniz.",

    // A11y / 404
    "skip.content": "İçeriğe geç",
    "notfound.text": "Aradığınız sayfa bulunamadı.",
    "notfound.home": "Ana sayfaya dön",

    // Compare table (yalnız olgu — fiyat/metrik/müşteri YOK)
    "compare.title": "Ürünler bir bakışta",
    "compare.h_sector": "Sektör",
    "compare.h_product": "Ürün",
    "compare.h_highlight": "Öne çıkan",
    "compare.h_status": "Durum",
    "compare.h_site": "Site",

    // Team — gerçek ekip (kanıtlanabilir güven sinyali)
    "team.tag": "Ekip",
    "team.title": "Arkasındaki gerçek ekip",
    "team.sub": "Küçük bir ekibiz ve arkasındayız — doğrudan bize ulaşın.",

    // Final CTA
    "final.title": "Mühendislik çalışmalarını inceleyin",
    "final.sub":
      "GitHub profilinden yayınlanan projelere ulaşabilirsiniz.",
    "final.cta": "GitHub profili",

    // Footer
    "footer.tagline": "Yazılım mühendisliği portföyü.",
    "footer.products": "Ürünler",
    "footer.company": "Şirket",
    "footer.legal": "Yasal",
    "footer.about": "Hakkımızda",
    "footer.contact": "İletişim",
    "footer.careers": "Kariyer",
    "footer.privacy": "Gizlilik",
    "footer.kvkk": "KVKK Aydınlatma",
    "footer.terms": "Kullanım Şartları",
    "footer.rights": "Tüm hakları saklıdır.",
  },

  en: {
    "nav.products": "Projects",
    "nav.approach": "Approach",
    "nav.why": "Why Nivora",
    "nav.contact": "Contact",
    "cta.contact": "GitHub profile",

    "hero.badge": "Software engineering portfolio",
    "hero.title_pre": "Nivora —",
    "hero.rotate": ["property", "campsite", "event", "expense", "construction"],
    "hero.title_post": "management software projects.",
    "hero.subtitle":
      "Business software, automation and engineering projects across several domains. Projects are at different development stages; production readiness is not claimed.",
    "hero.cta_primary": "Explore projects",
    "hero.cta_secondary": "GitHub profile",
    "trust.products": "Software projects",
    "trust.infra": "Multiple domains",
    "trust.design": "Engineering portfolio",
    "trust.kvkk": "Privacy design goals",

    "struct.tag": "Shared engineering foundation",
    "struct.title": "Focused projects across several domains.",
    "struct.sub":
      "The projects explore shared design and engineering approaches.",
    "struct.points": ["Domain-focused workflows","Different stages of development","Shared design and infrastructure approaches"],
    "struct.diagram_core": "Shared foundation",
    "struct.diagram_layers": ["Design system", "Identity & billing", "Infra & compliance"],

    "products.title": "Nivora projects",
    "products.sub": "Engineering projects and prototypes for different industries.",
    "products.caption": "This portfolio does not claim commercial availability or production readiness.",
    "sectors.all": "All",
    "sectors.aria": "Filter by industry",
    "status.live": "Published",
    "status.soon": "Development",
    "card.open_new_tab": "open in a new tab",
    "card.open_live": "Visit site",
    "constellation.aria": "Quick access to products",

    "approach.tag": "How we build",
    "approach.title": "One shared foundation — what it means for you.",
    "approach.sub":
      "Common design, integration and infrastructure components can be reused across projects.",
    "approach.f1.t": "Familiar interface",
    "approach.f1.d": "Move between products without relearning — the interface feels familiar.",
    "approach.f2.t": "Shared engineering approach",
    "approach.f2.d": "Workflow clarity, usability and maintainability are priorities.",
    "approach.f3.t": "Privacy by design goals",
    "approach.f3.d": "Privacy and security are design goals; regulatory compliance is not certified.",
    "approach.f4.t": "Built on what we've learned",
    "approach.f4.d": "A maturing shared core means a new industry isn't a fresh start.",

    "why.tag": "Why Nivora",
    "why.title": "Problem-focused software engineering",
    "why.quote":
      "This portfolio presents business problems, engineering decisions and development work.",
    "why.b1.t": "Privacy design goals",
    "why.b1.d": "Controlled handling of sensitive data is a design objective.",
    "why.b2.t": "Business problem focus",
    "why.b2.d": "Software aims to simplify operational workflows.",
    "why.b3.t": "Development projects",
    "why.b3.d": "Projects are at different stages of maturity.",
    "why.b4.t": "Continuously improving",
    "why.b4.d": "Products mature together on a shared foundation — an improvement in one carries to the others.",

    "principles.title": "Our principles",
    "principles.points": ["No unverified metrics or production claims","Simplicity and clarity","Reusable engineering components","Continuous learning"],
    "principles.note":
      "This is a project showcase, not a commercial or live-service commitment.",

    "process.tag": "How we work",
    "process.title": "From idea to software prototype",
    "process.steps": ["Analyze the business problem","Design a focused solution","Build and validate","Learn from the results"],

    "faq.tag": "FAQ",
    "faq.title": "Frequently asked",
    "faq.q1": "Does Nivora have its own dashboard or app?",
    "faq.a1": "No. This page is an engineering project portfolio.",
    "faq.q2": "Are the projects in production?",
    "faq.a2": "Projects are at different development stages. Live service and commercial availability are not verified.",
    "faq.q3": "Does this site collect data from me?",
    "faq.a3": "This portfolio has no contact form; theme and language preferences may be stored on your device.",
    "faq.q4": "Is this a commercial service?",
    "faq.a4": "This edition is an engineering portfolio.",
    "faq.q5": "Where can I explore the projects?",
    "faq.a5": "Review published source code through the GitHub profile.",

    "skip.content": "Skip to content",
    "notfound.text": "The page you're looking for was not found.",
    "notfound.home": "Back to home",

    "compare.title": "Products at a glance",
    "compare.h_sector": "Industry",
    "compare.h_product": "Product",
    "compare.h_highlight": "Highlight",
    "compare.h_status": "Status",
    "compare.h_site": "Site",

    "team.tag": "Team",
    "team.title": "The real team behind it",
    "team.sub": "A small team, and we stand behind it — reach us directly.",

    "final.title": "Explore the engineering work",
    "final.sub":
      "Find published projects through the GitHub profile.",
    "final.cta": "GitHub profile",

    "footer.tagline": "Software engineering portfolio.",
    "footer.products": "Products",
    "footer.company": "Company",
    "footer.legal": "Legal",
    "footer.about": "About",
    "footer.contact": "Contact",
    "footer.careers": "Careers",
    "footer.privacy": "Privacy",
    "footer.kvkk": "KVKK notice",
    "footer.terms": "Terms",
    "footer.rights": "All rights reserved.",
  },
};

// English-fallback raw lookup.
export function mraw(lang: Lang, key: string): MVal | undefined {
  return MARKETING_STRINGS[lang]?.[key] ?? MARKETING_STRINGS.en?.[key];
}

// Single string (joins arrays with a space; falls back to the key so a missing
// string is visible in dev rather than rendering empty).
export function mstr(lang: Lang, key: string): string {
  const v = mraw(lang, key);
  if (typeof v === "string") return v;
  if (Array.isArray(v)) return v.join(" ");
  return key;
}

// String list (wraps a lone string; empty array if absent).
export function mlist(lang: Lang, key: string): string[] {
  const v = mraw(lang, key);
  if (Array.isArray(v)) return v;
  return v ? [v] : [];
}
