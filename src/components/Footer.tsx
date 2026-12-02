"use client";

import { Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";
import { contactLinks } from "@/data/projects";

export default function Footer() {
  const { d } = useLanguage();
  const year = new Date().getFullYear();

  const links = [
    { icon: <GithubIcon size={16} />, href: contactLinks.github, label: `${d.a11y.github} ${d.a11y.new_tab}`, external: true },
    { icon: <LinkedinIcon size={16} />, href: contactLinks.linkedin, label: `${d.a11y.linkedin} ${d.a11y.new_tab}`, external: true },
    { icon: <Mail size={16} aria-hidden="true" />, href: `mailto:${contactLinks.email}`, label: d.a11y.email, external: false },
  ];

  return (
    <footer
      className="flex flex-col items-center justify-between gap-4 border-t px-8 py-8 sm:flex-row md:px-16"
      style={{ borderColor: "var(--border-dark)", backgroundColor: "var(--dark)" }}
      data-theme="dark"
    >
      <p aria-hidden="true" className="font-display text-xl tracking-widest" style={{ color: "var(--dark-text)" }}>
        PM.
      </p>
      <p className="text-xs font-mono" style={{ color: "var(--muted-on-dark)" }}>
        © {year} Pol Marsol Torras
      </p>
      <ul className="flex items-center gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              aria-label={link.label}
              className="flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-60"
              style={{ color: "var(--muted-on-dark)" }}
            >
              {link.icon}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
