"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { locales, localeNames, localePath, localeTags } from "@/i18n/config";

export default function LanguageSwitcher({
  fg,
  muted,
  className = "",
}: {
  fg: string;
  muted: string;
  className?: string;
}) {
  const { locale, setLocale, d } = useLanguage();

  return (
    <nav aria-label={d.a11y.language} className={className}>
      <ul className="flex items-center gap-1">
        {locales.map((code) => {
          const active = code === locale;
          return (
            <li key={code}>
              <a
                href={localePath(code)}
                hrefLang={localeTags[code].lang}
                lang={localeTags[code].lang}
                aria-current={active ? "true" : undefined}
                title={localeNames[code]}
                onClick={(event) => {
                  event.preventDefault();
                  setLocale(code);
                }}
                className="flex min-h-[44px] min-w-[36px] items-center justify-center font-mono text-[0.85rem] uppercase tracking-[0.14em] transition-colors"
                style={{
                  color: active ? fg : muted,
                  textDecoration: active ? "underline" : "none",
                  textUnderlineOffset: "0.35em",
                }}
              >
                <span className="sr-only">{localeNames[code]}</span>
                <span aria-hidden="true">{code}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
