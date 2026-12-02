"use client";

import { Award } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import StickySection from "./StickySection";

const eyebrow = "mb-6 text-xs font-mono uppercase tracking-widest";

export default function Education() {
  const { d } = useLanguage();
  const e = d.education;

  return (
    <StickySection id="education" number="04" title={e.title} titleVariant="scale">
      <div className="grid max-w-5xl gap-12 md:grid-cols-2 md:gap-20">
        <div>
          <ol className="mb-12 space-y-10">
            {e.degrees.map((degree) => (
              <li key={degree.degree}>
                <p
                  className="mb-3 font-mono text-xs uppercase tracking-widest"
                  style={{ color: "var(--muted-on-light)" }}
                  data-reveal
                >
                  {degree.period} · {degree.university}
                </p>
                <h3
                  className="mb-3 font-display text-3xl leading-tight md:text-4xl"
                  style={{ color: "var(--light-text)" }}
                  data-reveal="title"
                >
                  {degree.degree}
                </h3>
                <p
                  className="mb-3 inline-block border px-3 py-1.5 font-mono text-sm font-bold"
                  style={{ borderColor: "var(--border-light)", color: "var(--light-text)" }}
                  data-reveal
                >
                  {degree.badge}
                </p>
                <ul className="space-y-1.5">
                  {degree.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm leading-relaxed"
                      style={{ color: "var(--muted-on-light)" }}
                      data-reveal
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--muted-on-light)" }}
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <h4 className={eyebrow} style={{ color: "var(--muted-on-light)" }} data-reveal>
            {e.notable_title}
          </h4>
          <dl className="divide-y" style={{ borderColor: "var(--border-light)" }}>
            {e.subjects.map((subject) => (
              <div
                key={subject.name}
                className="flex items-center justify-between gap-4 py-3"
                style={{ borderColor: "var(--border-light)" }}
                data-reveal
              >
                <dt className="text-sm" style={{ color: "var(--muted-on-light)" }}>
                  {subject.name}
                </dt>
                <dd className="shrink-0 font-mono text-sm font-bold" style={{ color: "var(--light-text)" }}>
                  {subject.grade}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h4 className={eyebrow} style={{ color: "var(--muted-on-light)" }} data-reveal>
            {e.awards_title}
          </h4>
          <ul className="mb-12 space-y-4">
            {e.awards.map((award) => (
              <li
                key={award.name}
                className="flex gap-4 border p-5"
                style={{ borderColor: "var(--light-text)" }}
                data-reveal
              >
                <Award size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="mb-0.5 flex flex-wrap items-baseline justify-between gap-x-3 text-sm font-medium" style={{ color: "var(--light-text)" }}>
                    {award.name}
                    {award.date && (
                      <span className="font-mono text-xs font-normal" style={{ color: "var(--muted-on-light)" }}>
                        {award.date}
                      </span>
                    )}
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--muted-on-light)" }}>
                    {award.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <h4 className={eyebrow} style={{ color: "var(--muted-on-light)" }} data-reveal>
            {e.certifications}
          </h4>
          <ul className="mb-12 space-y-4">
            {e.certs.map((cert) => (
              <li key={cert.name} className="border p-5" style={{ borderColor: "var(--border-light)" }} data-reveal>
                <p className="mb-0.5 text-sm font-medium" style={{ color: "var(--light-text)" }}>
                  {cert.name}
                </p>
                <p className="text-xs font-mono" style={{ color: "var(--muted-on-light)" }}>
                  {cert.detail}
                </p>
              </li>
            ))}
          </ul>

          <h4 className={eyebrow} style={{ color: "var(--muted-on-light)" }} data-reveal>
            {e.languages_title}
          </h4>
          <dl className="divide-y" style={{ borderColor: "var(--border-light)" }}>
            {e.languages.map((language) => (
              <div
                key={language.lang}
                className="flex justify-between gap-4 py-3"
                style={{ borderColor: "var(--border-light)" }}
                data-reveal
              >
                <dt className="text-sm" style={{ color: "var(--muted-on-light)" }}>
                  {language.lang}
                </dt>
                <dd className="text-right text-xs font-mono" style={{ color: "var(--light-text)" }}>
                  {language.level}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </StickySection>
  );
}
