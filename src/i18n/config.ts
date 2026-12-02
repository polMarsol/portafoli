export const SITE_URL = "https://polmarsol.me";

export const locales = ["en", "es", "ca"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Locales that live under a path prefix (/es/, /ca/). English is served at the root. */
export const prefixedLocales = locales.filter((l) => l !== defaultLocale) as Exclude<
  Locale,
  typeof defaultLocale
>[];

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
  ca: "Català",
};

/** BCP-47 tags used for <html lang>, hreflang and og:locale. */
export const localeTags: Record<Locale, { lang: string; og: string }> = {
  en: { lang: "en", og: "en_GB" },
  es: { lang: "es", og: "es_ES" },
  ca: { lang: "ca", og: "ca_ES" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localePath(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}/`;
}

export const LOCALE_STORAGE_KEY = "locale";
