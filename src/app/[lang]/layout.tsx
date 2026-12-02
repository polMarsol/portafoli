import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RootDocument from "@/components/RootDocument";
import { buildMetadata } from "@/lib/seo";
import { isLocale, prefixedLocales } from "@/i18n/config";

export { viewport } from "@/lib/seo";

// English is served at "/"; only the other locales get a path prefix.
export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? buildMetadata(lang) : {};
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang) || lang === "en") notFound();
  return <RootDocument locale={lang}>{children}</RootDocument>;
}
