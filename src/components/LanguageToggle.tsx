"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Locale } from "@/data/translations";

export default function LanguageToggle({ fg, muted }: { fg: string; muted: string }) {
  const { locale, setLocale } = useLanguage();

  // Toggle is EN/ES only — anything else counts as English.
  const activeCode: Locale = locale === "es" ? "es" : "en";
  const target: Locale = activeCode === "en" ? "es" : "en";

  return (
    <button
      onClick={() => setLocale(target)}
      className="group flex min-h-[44px] items-center font-mono text-[0.92rem] uppercase tracking-[0.14em] outline-none"
      style={{ color: muted }}
      aria-label={`Switch language to ${target.toUpperCase()}`}
    >
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
          {activeCode.toUpperCase()}
        </span>
        <span
          className="absolute left-0 top-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
          style={{ color: fg }}
        >
          {target.toUpperCase()}
        </span>
      </span>
    </button>
  );
}
