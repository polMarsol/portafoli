"use client";

import { useEffect } from "react";

const STAGGER = 0.06;
const MAX_DELAY = 0.3;

/**
 * Reveals every `[data-reveal]` element the first time it scrolls into view.
 * Styling lives in globals.css; elements revealed in the same frame are staggered.
 */
export default function RevealObserver() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let batchIndex = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.style.setProperty("--reveal-delay", `${Math.min(batchIndex * STAGGER, MAX_DELAY)}s`);
          el.classList.add("is-revealed");
          observer.unobserve(el);
          batchIndex += 1;
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  return null;
}
