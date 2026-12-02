import { Geist, Geist_Mono, Bebas_Neue } from "next/font/google";
import Providers from "@/components/Providers";
import { personJsonLd } from "@/lib/seo";
import { translations } from "@/data/translations";
import { LOCALE_STORAGE_KEY, defaultLocale, localeTags, prefixedLocales, type Locale } from "@/i18n/config";
import "@/app/globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "latin-ext"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext"] });
const bebasNeue = Bebas_Neue({ variable: "--font-bebas", weight: "400", subsets: ["latin", "latin-ext"] });

/**
 * Runs before first paint:
 *  - marks <html> with `.js` so reveal animations only hide content when JS is available;
 *  - on the English root, sends returning visitors to the language they chose before.
 */
function bootScript(locale: Locale) {
  const redirect =
    locale === defaultLocale
      ? `try{var l=localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)});if(${JSON.stringify(
          prefixedLocales
        )}.indexOf(l)>-1){location.replace("/"+l+"/"+location.hash)}}catch(e){}`
      : "";
  return `document.documentElement.classList.add("js");${redirect}`;
}

export default function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const jsonLd = JSON.stringify(personJsonLd(locale)).replace(/</g, "\\u003c");

  return (
    <html
      lang={localeTags[locale].lang}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable}`}
    >
      {/* App Router root layouts render <head> directly; this rule targets the Pages Router. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript(locale) }} />
      </head>
      <body className="min-h-screen antialiased">
        <a href="#main" className="skip-link">
          {translations[locale].a11y.skip}
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        <Providers locale={locale}>{children}</Providers>
      </body>
    </html>
  );
}
