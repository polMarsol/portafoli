"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// "Hello" across many languages / scripts. Purely decorative: hidden from
// assistive tech so screen readers aren't interrupted every two seconds.
const GREETINGS = [
  "Hola",
  "Hello",
  "Bonjour",
  "Ciao",
  "Olá",
  "Hallo",
  "你好",
  "こんにちは",
  "Привет",
  "مرحبا",
  "안녕",
  "नमस्ते",
  "Hej",
  "Salut",
  "Merhaba",
  "Γειά",
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function RotatingGreeting() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((v) => (v + 1) % GREETINGS.length), 2000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      aria-hidden="true"
      className="font-display"
      style={{
        display: "inline-flex",
        justifyContent: "flex-end",
        alignItems: "baseline",
        textAlign: "right",
        color: "var(--light-text)",
        fontSize: "clamp(1.7rem, 4.4vw, 3.8rem)",
        lineHeight: 1,
        letterSpacing: "0.02em",
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={index}
          initial={{ opacity: 0, y: "0.32em" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-0.32em" }}
          transition={{ duration: 0.5, ease: EASE }}
          style={{ display: "inline-block" }}
        >
          {GREETINGS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
