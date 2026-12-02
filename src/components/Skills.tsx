"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { skills, type SkillCategory } from "@/data/projects";
import StickySection from "./StickySection";

const categories = Object.keys(skills) as SkillCategory[];

export default function Skills() {
  const { d } = useLanguage();

  return (
    <StickySection id="skills" number="05" title={d.skills.title}>
      <dl className="max-w-5xl divide-y" style={{ borderColor: "var(--border-light)" }}>
        {categories.map((category) => (
          <div
            key={category}
            className="grid gap-4 py-7 md:grid-cols-4"
            style={{ borderColor: "var(--border-light)" }}
            data-reveal
          >
            <dt
              className="pt-1 text-xs font-mono uppercase tracking-widest md:col-span-1"
              style={{ color: "var(--muted-on-light)" }}
            >
              {d.skills.categories[category]}
            </dt>
            <dd className="md:col-span-3">
              <ul className="flex flex-wrap gap-x-8 gap-y-2.5">
                {skills[category].map((skill) => (
                  <li key={skill} className="text-sm" style={{ color: "var(--light-text)" }}>
                    {skill}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </StickySection>
  );
}
