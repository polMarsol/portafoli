"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import GlyphText, { outerWeight } from "@/components/GlyphText";

type TitleVariant = "drop" | "scale";
type TitleHold = "none" | "sm" | "md";

interface Props {
  id: string;
  number: string;
  title: string;
  dark?: boolean;
  titleVariant?: TitleVariant;
  titleHold?: TitleHold;
  children: React.ReactNode;
}

const EASE = [0.16, 1, 0.3, 1] as const;
const titleSize = "clamp(1.85rem, 4.8vw, 4.5rem)";
const holdSpaceMap: Record<TitleHold, string> = {
  none: "0px",
  sm: "clamp(40px, 6vh, 68px)",
  md: "clamp(72px, 10vh, 120px)",
};

function Title({ title, isInView, fg }: { title: string; isInView: boolean; fg: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <GlyphText
      text={title}
      style={{ columnGap: "0.26em" }}
      renderGlyph={(char, index, total) => {
        const w = outerWeight(index, total);
        return (
          <motion.span
            style={{ display: "inline-block", color: fg }}
            initial={reduceMotion ? false : { y: "-112%" }}
            animate={{ y: reduceMotion || isInView ? "0%" : "-112%" }}
            transition={{
              duration: reduceMotion ? 0 : 0.9 + w * 0.55,
              ease: EASE,
              delay: reduceMotion ? 0 : Math.pow(w, 1.35) * 0.46,
            }}
          >
            {char}
          </motion.span>
        );
      }}
    />
  );
}

export default function StickySection({
  id,
  number,
  title,
  dark = false,
  titleVariant = "drop",
  titleHold = "none",
  children,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(sectionRef, { margin: "0px 0px -15% 0px" });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.55], [1, 0.92]);

  const bg = dark ? "var(--dark)" : "var(--light)";
  const fg = dark ? "var(--dark-text)" : "var(--light-text)";
  const muted = dark ? "var(--muted-on-dark)" : "var(--muted-on-light)";
  const border = dark ? "var(--border-dark)" : "var(--border-light)";
  const headingId = `${id}-heading`;

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={headingId}
      style={{ backgroundColor: bg, color: fg, position: "relative" }}
      data-theme={dark ? "dark" : "light"}
    >
      {/* Sticky header sits *under* the fixed navbar: its top padding reserves the navbar's height. */}
      <div
        className="px-8 md:px-16"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          backgroundColor: bg,
          paddingTop: "calc(var(--nav-h) + 0.75rem)",
          paddingBottom: "0.95rem",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-6">
          <motion.h2
            id={headingId}
            className="font-display min-w-0"
            style={{
              fontSize: titleSize,
              lineHeight: 0.94,
              color: fg,
              transformOrigin: "left center",
              scale: titleVariant === "scale" && !reduceMotion ? scale : 1,
            }}
          >
            <span className="sr-only">{title}</span>
            <Title title={title} isInView={isInView} fg={fg} />
          </motion.h2>

          <span
            aria-hidden="true"
            className="font-display select-none hidden md:block"
            style={{
              fontSize: "clamp(4rem, 10vw, 9rem)",
              color: muted,
              opacity: 0.18,
              lineHeight: 0.82,
              pointerEvents: "none",
              flexShrink: 0,
            }}
          >
            {number}
          </span>
        </div>

        <motion.div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "1px",
            backgroundColor: border,
            transformOrigin: "left",
          }}
          initial={reduceMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: reduceMotion || isInView ? 1 : 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.12 }}
        />
      </div>

      <div className="px-8 pb-24 pt-12 md:px-16">
        {titleHold !== "none" && <div aria-hidden="true" style={{ height: holdSpaceMap[titleHold] }} />}
        {children}
      </div>
    </section>
  );
}
