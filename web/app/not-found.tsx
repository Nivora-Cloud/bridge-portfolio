import Link from "next/link";
import { cookies } from "next/headers";
import { DEFAULT_LANG, isLang } from "@/lib/i18n/catalogue";
import { LANG_COOKIE } from "@/lib/cookies";
import { mstr } from "@/lib/i18n/marketing";

// Server component — resolve the language from the cookie (same as the root layout)
// so the 404 speaks the visitor's language without a client round-trip.
export default async function NotFound() {
  const langCookie = (await cookies()).get(LANG_COOKIE)?.value;
  const lang = isLang(langCookie) ? langCookie : DEFAULT_LANG;
  return (
    <section className="mk-section nv-notfound">
      <h1>404</h1>
      <p>{mstr(lang, "notfound.text")}</p>
      <Link href="/" className="btn primary mk-btn-lg">
        {mstr(lang, "notfound.home")}
      </Link>
    </section>
  );
}
