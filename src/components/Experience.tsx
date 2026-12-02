"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import StickySection from "./StickySection";

export default function Experience() {
  const { d } = useLanguage();

  return (
    <StickySection id="experience" number="02" title={d.experience.title} dark titleVariant="scale" titleHold="sm">
      <ol className="max-w-5xl divide-y" style={{ borderColor: "var(--border-dark)" }}>
        {d.experience.items.map((item) => (
          <li
            key={`${item.company}-${item.period}`}
            className="grid gap-8 py-14 md:grid-cols-3"
            style={{ borderColor: "var(--border-dark)" }}
          >
            <div data-reveal>
              <p className="mb-3 font-mono text-xs tracking-wider" style={{ color: "var(--muted-on-dark)" }}>
                {item.period}
              </p>
              <span
                className="border px-2 py-0.5 text-xs font-mono uppercase tracking-widest"
                style={{ color: "var(--muted-on-dark)", borderColor: "var(--border-dark)" }}
              >
                {item.type}
              </span>
            </div>

            <div className="md:col-span-2">
              <h3
                className="font-display leading-tight mb-1"
                style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)", color: "var(--dark-text)" }}
                data-reveal="title"
              >
                {item.role}
              </h3>
              <p className="mb-6 text-sm uppercase tracking-widest" style={{ color: "var(--muted-on-dark)" }} data-reveal>
                {item.company}
              </p>
              <ul className="space-y-3">
                {item.description.map((line) => (
                  <li
                    key={line}
                    className="flex gap-3 text-sm leading-relaxed"
                    style={{ color: "var(--muted-on-dark)" }}
                    data-reveal
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full"
                      style={{ backgroundColor: "var(--muted-on-dark)" }}
                    />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </StickySection>
  );
}
