import type { Metadata, Viewport } from "next";
import { translations } from "@/data/translations";
import { contactLinks } from "@/data/projects";
import { SITE_URL, locales, localePath, localeTags, type Locale } from "@/i18n/config";

export const viewport: Viewport = {
  themeColor: "#f5f5f3",
  colorScheme: "light",
};

export function buildMetadata(locale: Locale): Metadata {
  const d = translations[locale];
  const languages = Object.fromEntries(locales.map((l) => [localeTags[l].lang, localePath(l)]));

  return {
    metadataBase: new URL(SITE_URL),
    title: d.meta.title,
    description: d.meta.description,
    applicationName: "Pol Marsol",
    authors: [{ name: "Pol Marsol Torras", url: SITE_URL }],
    creator: "Pol Marsol Torras",
    keywords: [
      "Pol Marsol",
      "Pol Marsol Torras",
      "AI Researcher",
      "MSc Artificial Intelligence",
      "Machine Learning",
      "Natural Language Processing",
      "Machine Learning for Health",
      "Dyslexia",
      "NECODYS",
      "Portfolio",
    ],
    alternates: {
      canonical: localePath(locale),
      languages: { ...languages, "x-default": "/" },
    },
    openGraph: {
      type: "profile",
      firstName: "Pol",
      lastName: "Marsol Torras",
      url: localePath(locale),
      siteName: "Pol Marsol",
      title: d.meta.title,
      description: d.meta.description,
      locale: localeTags[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeTags[l].og),
      images: [{ url: "/og.png", width: 1200, height: 630, alt: d.meta.og_alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: d.meta.title,
      description: d.meta.description,
      images: [{ url: "/og.png", alt: d.meta.og_alt }],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "32x32" },
        { url: "/favicon.svg", type: "image/svg+xml" },
      ],
      apple: "/apple-touch-icon.png",
    },
    robots: { index: true, follow: true },
  };
}

export function personJsonLd(locale: Locale) {
  const d = translations[locale];
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Pol Marsol Torras",
    alternateName: "Pol Marsol",
    url: SITE_URL + localePath(locale),
    image: `${SITE_URL}/pol.webp`,
    jobTitle: "AI Researcher · MSc Student in Artificial Intelligence",
    description: d.meta.description,
    email: `mailto:${contactLinks.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Igualada",
      addressRegion: "Barcelona",
      addressCountry: "ES",
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universitat de Lleida" },
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Universitat Politècnica de Catalunya (UPC) — Master in Artificial Intelligence",
    },
    award: [
      "1st TICAnoia Award — best Bachelor's Thesis in Computer Engineering (UdL, 2026)",
      "Extraordinary Degree Award — Universitat de Lleida",
    ],
    knowsAbout: [
      "Machine Learning",
      "Artificial Intelligence",
      "Natural Language Processing",
      "Large Language Models",
      "Computer Vision",
      "Machine Learning for Health",
      "Automated Planning",
    ],
    knowsLanguage: ["ca", "es", "en"],
    sameAs: [contactLinks.github, contactLinks.linkedin],
  };
}
