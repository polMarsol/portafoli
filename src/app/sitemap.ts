import type { MetadataRoute } from "next";
import { SITE_URL, locales, localePath, localeTags } from "@/i18n/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((l) => [localeTags[l].lang, SITE_URL + localePath(l)])
  );

  return locales.map((locale) => ({
    url: SITE_URL + localePath(locale),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: { languages },
  }));
}
