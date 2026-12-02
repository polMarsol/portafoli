"use client";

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
          <p className="mb-3 font-mono text-xs uppercase tracking-widest" style={{ color: "var(--muted-on-light)" }} data-reveal>
            {e.period}
          </p>
          <h3
            className="mb-1 font-display text-3xl leading-tight md:text-4xl"
            style={{ color: "var(--light-text)" }}
            data-reveal="title"
          >
            {e.degree}
          </h3>
          <p className="mb-4 text-sm uppercase tracking-widest" style={{ color: "var(--muted-on-light)" }} data-reveal>
            {e.university}
          </p>
          <p
            className="mb-10 inline-block border px-3 py-1.5 font-mono text-sm font-bold"
            style={{ borderColor: "var(--border-light)", color: "var(--light-text)" }}
            data-reveal
          >
            {e.gpa}
          </p>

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
                className="flex justify-between py-3"
                style={{ borderColor: "var(--border-light)" }}
                data-reveal
              >
                <dt className="text-sm" style={{ color: "var(--muted-on-light)" }}>
                  {language.lang}
                </dt>
                <dd className="text-xs font-mono" style={{ color: "var(--light-text)" }}>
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
