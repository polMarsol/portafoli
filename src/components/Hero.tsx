"use client";

import type { CSSProperties } from "react";
import RotatingGreeting from "@/components/RotatingGreeting";
import GlyphText, { outerWeight } from "@/components/GlyphText";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";
import { MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { contactLinks } from "@/data/projects";

const fade = (delay: number) => ({ "--delay": `${delay}s` }) as CSSProperties;

export default function Hero() {
  const { d } = useLanguage();
  const lines = d.hero.headlineLines;

  return (
    <section
      id="hero"
      className="relative flex min-h-dvh flex-col justify-between px-6 pb-10 md:px-10 md:pb-12"
      style={{ backgroundColor: "var(--light)", paddingTop: "calc(var(--nav-h) + 0.5rem)" }}
      data-theme="light"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-center gap-7 pb-6 pt-8 md:gap-8 md:pb-8 md:pt-10">
        <div className="flex items-center justify-between gap-6">
          <div className="hero-fade" style={fade(0.95)}>
            {/* Decorative: the name is announced by the <h1> below. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/pol-marsol-logo.svg"
              alt=""
              width={168}
              height={115}
              className="h-auto w-[124px] min-w-[124px] md:w-[168px]"
              draggable={false}
            />
          </div>

          <div className="hero-fade" style={fade(1.07)}>
            <RotatingGreeting />
          </div>
        </div>

        <h1 className="flex flex-col gap-1 md:gap-0.5">
          <span className="sr-only">Pol Marsol — {lines.join(", ")}</span>
          {lines.map((line, lineIndex) => (
            <GlyphText
              key={line}
              text={line}
              className="font-display"
              style={{
                // First line is the headline; the second reads as a large subtitle.
                fontSize: lineIndex === 0 ? "clamp(2.6rem, 8vw, 9rem)" : "clamp(1.55rem, 4.3vw, 4.9rem)",
                letterSpacing: "0.03em",
                lineHeight: 0.88,
                color: lineIndex === 0 ? "var(--light-text)" : "var(--muted-on-light)",
                marginTop: lineIndex === 0 ? 0 : "0.3em",
              }}
              renderGlyph={(char, i, total) => {
                const w = outerWeight(i, total);
                return (
                  <span
                    className="hero-char"
                    style={
                      {
                        "--dur": `${1.05 + w * 0.72}s`,
                        "--delay": `${0.16 + lineIndex * 0.22 + Math.pow(w, 1.35) * 0.5}s`,
                      } as CSSProperties
                    }
                  >
                    {char}
                  </span>
                );
              }}
            />
          ))}
        </h1>
      </div>

      <div
        className="hero-fade mx-auto flex w-full max-w-[1600px] flex-wrap items-center justify-between gap-5 border-t pt-6 md:pt-7"
        style={{ ...fade(1.19), borderColor: "var(--border-light)" }}
      >
        <p
          className="flex items-center gap-1.5 text-xs font-mono md:text-sm"
          style={{ color: "var(--muted-on-light)" }}
        >
          <MapPin size={12} aria-hidden="true" /> {d.hero.location}
        </p>

        <div className="flex flex-wrap items-center gap-5 md:gap-7">
          <a
            href={contactLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center gap-1.5 text-xs font-mono transition-opacity hover:opacity-60 md:text-sm"
            style={{ color: "var(--light-text)" }}
          >
            <GithubIcon size={13} /> polMarsol
            <span className="sr-only">
              {d.a11y.github} {d.a11y.new_tab}
            </span>
          </a>
          <a
            href={contactLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center gap-1.5 text-xs font-mono transition-opacity hover:opacity-60 md:text-sm"
            style={{ color: "var(--light-text)" }}
          >
            <LinkedinIcon size={13} /> pol-marsol
            <span className="sr-only">
              {d.a11y.linkedin} {d.a11y.new_tab}
            </span>
          </a>
          <a
            href="#contact"
            className="border px-4 py-2.5 text-xs font-mono uppercase tracking-widest transition-opacity hover:opacity-60 md:px-5 md:text-sm"
            style={{ color: "var(--light-text)", borderColor: "var(--light-text)" }}
          >
            {d.hero.cta_contact} <span aria-hidden="true">-&gt;</span>
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="hero-fade absolute bottom-5 left-1/2 -translate-x-1/2 md:bottom-6"
        style={fade(1.3)}
      >
        <div
          className="origin-top"
          style={{
            width: "1px",
            height: "2rem",
            backgroundColor: "var(--border-light)",
            animation: "pulse-line 2.6s ease-in-out infinite",
          }}
        />
      </div>
    </section>
  );
}
