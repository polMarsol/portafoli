"use client";

import { createContext, useContext, useMemo, ReactNode } from "react";
import { translations, type Dictionary } from "@/data/translations";
import { LOCALE_STORAGE_KEY, localePath, type Locale } from "@/i18n/config";

interface LanguageContextType {
  locale: Locale;
  d: Dictionary;
  /** Navigates to the localized URL of the page, keeping the current section hash. */
  setLocale: (locale: Locale) => void;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value = useMemo<LanguageContextType>(
    () => ({
      locale,
      d: translations[locale],
      setLocale: (next) => {
        try {
          localStorage.setItem(LOCALE_STORAGE_KEY, next);
        } catch {
          // Storage can be unavailable (private mode); the URL still carries the locale.
        }
        if (next !== locale) window.location.assign(localePath(next) + window.location.hash);
      },
    }),
    [locale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
