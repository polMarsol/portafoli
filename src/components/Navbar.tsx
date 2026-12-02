"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useChat } from "@/contexts/ChatContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const SECTION_IDS = ["about", "experience", "projects", "education", "skills"] as const;

function RollingLabel({ label, fg }: { label: string; fg: string }) {
  return (
    <span className="relative block overflow-hidden">
      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0"
        style={{ color: fg }}
      >
        {label}
      </span>
    </span>
  );
}

export default function Navbar() {
  const { d } = useLanguage();
  const { open: openChat } = useChat();
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Switch navbar colours based on the section currently under it.
  useEffect(() => {
    const probeY = 36;
    const sections = document.querySelectorAll<HTMLElement>("[data-theme]");
    const visible = new Map<Element, string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.set(entry.target, entry.target.getAttribute("data-theme") ?? "light");
          else visible.delete(entry.target);
        });
        setIsDark(Array.from(visible.values()).includes("dark"));
      },
      // A 1px band at `probeY` from the top of the viewport.
      { rootMargin: `-${probeY}px 0px -${Math.max(window.innerHeight - probeY - 1, 0)}px 0px` }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Mobile menu: close on Escape or when clicking outside.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  const links = SECTION_IDS.map((id) => ({ id, label: d.nav[id] }));
  const fg = isDark ? "var(--dark-text)" : "var(--light-text)";
  const muted = isDark ? "rgba(245,245,243,0.78)" : "rgba(12,12,11,0.74)";
  const navBg = isDark ? "rgba(12,12,11,0.82)" : "rgba(245,245,243,0.82)";

  return (
    <header
      ref={headerRef}
      className="nav-enter fixed left-0 right-0 top-0 z-50 transition-colors duration-300"
      style={{ backgroundColor: navBg, backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-10" style={{ height: "var(--nav-h)" }}>
        <a
          href="#hero"
          aria-label={d.a11y.home}
          className="text-left font-sans text-[1.3rem] font-black uppercase leading-[0.78] tracking-[-0.06em] transition-opacity hover:opacity-70 md:text-[1.6rem]"
          style={{ color: fg }}
        >
          <span className="block">POL</span>
          <span className="block">MARSOL</span>
        </a>

        <nav aria-label="Main" className="hidden flex-1 justify-center px-4 xl:flex">
          <ul className="flex items-center gap-5 2xl:gap-7">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="group flex min-h-[44px] items-center gap-2 font-mono text-[0.85rem] uppercase tracking-[0.14em] transition-colors"
                  style={{ color: muted }}
                >
                  <span aria-hidden="true" className="transition-transform duration-500 ease-out group-hover:-translate-x-1">[</span>
                  <RollingLabel label={label} fg={fg} />
                  <span aria-hidden="true" className="transition-transform duration-500 ease-out group-hover:translate-x-1">]</span>
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={openChat}
                aria-haspopup="dialog"
                className="group flex min-h-[44px] items-center gap-2 font-mono text-[0.85rem] uppercase tracking-[0.14em] transition-colors"
                style={{ color: muted }}
              >
                <span aria-hidden="true" className="transition-transform duration-500 ease-out group-hover:-translate-x-1">[</span>
                <RollingLabel label={d.nav.chat} fg={fg} />
                <span aria-hidden="true" className="transition-transform duration-500 ease-out group-hover:translate-x-1">]</span>
              </button>
            </li>
          </ul>
        </nav>

        <div className="hidden items-center gap-6 xl:flex">
          <LanguageSwitcher fg={fg} muted={muted} />
          <a
            href="#contact"
            className="group flex min-h-[44px] items-center gap-3 font-sans text-[1rem] font-black uppercase tracking-[0.02em]"
            style={{ color: fg }}
          >
            <span className="relative">
              {d.nav.contact}
              <span
                aria-hidden="true"
                className="absolute bottom-[-0.22rem] left-0 h-px w-full origin-left scale-x-100 transition-transform duration-500 ease-out group-hover:scale-x-0"
                style={{ backgroundColor: fg }}
              />
              <span
                aria-hidden="true"
                className="absolute bottom-[-0.22rem] left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
                style={{ backgroundColor: fg }}
              />
            </span>
            <span aria-hidden="true" className="transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </a>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="flex min-h-[44px] items-center text-sm font-mono uppercase tracking-[0.22em] xl:hidden"
          style={{ color: fg }}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span aria-hidden="true">{menuOpen ? "✕" : "Menu"}</span>
          <span className="sr-only">{menuOpen ? d.a11y.menu_close : d.a11y.menu_open}</span>
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="px-6 pb-6 md:px-10 xl:hidden"
        style={{ borderTop: `1px solid ${isDark ? "var(--border-dark)" : "var(--border-light)"}` }}
      >
        <nav aria-label="Main">
          <ul className="flex flex-col gap-1 pt-3">
            {[...links, { id: "contact", label: d.nav.contact }].map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center font-mono text-base uppercase tracking-[0.14em]"
                  style={{ color: fg }}
                >
                  [ {label} ]
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => {
                  setMenuOpen(false);
                  openChat();
                }}
                className="flex min-h-[44px] items-center text-left font-mono text-base uppercase tracking-[0.14em]"
                style={{ color: fg }}
              >
                [ {d.nav.chat} ]
              </button>
            </li>
          </ul>
        </nav>
        <LanguageSwitcher fg={fg} muted={muted} className="pt-3" />
      </div>
    </header>
  );
}
