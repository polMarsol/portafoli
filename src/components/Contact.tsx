"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, Send } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";
import { contactLinks } from "@/data/projects";
import StickySection from "./StickySection";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xaqakrgd";

type Status = "idle" | "sending" | "success" | "error";

const labelClass = "mb-2 block text-xs font-mono uppercase tracking-widest";
const inputClass =
  "w-full bg-transparent px-0 py-3 text-sm border-0 border-b font-mono transition-colors placeholder:text-[color:var(--muted-on-dark)] focus:border-[color:var(--dark-text)] focus-visible:outline-offset-4";

export default function Contact() {
  const { d } = useLanguage();
  const c = d.contact;
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (response.ok) {
        form.reset();
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const links = [
    { icon: <Mail size={14} aria-hidden="true" />, label: contactLinks.email, sr: d.a11y.email, href: `mailto:${contactLinks.email}` },
    { icon: <Phone size={14} aria-hidden="true" />, label: contactLinks.phone, sr: d.a11y.phone, href: contactLinks.phoneHref },
    { icon: <GithubIcon size={14} />, label: "github.com/polMarsol", sr: d.a11y.github, href: contactLinks.github },
    { icon: <LinkedinIcon size={14} />, label: "linkedin.com/in/pol-marsol", sr: d.a11y.linkedin, href: contactLinks.linkedin },
  ];

  const inputStyle = { color: "var(--dark-text)", borderColor: "var(--border-dark)", caretColor: "var(--dark-text)" };

  return (
    <StickySection id="contact" number="06" title={c.title} dark>
      <div className="grid max-w-5xl gap-14 md:grid-cols-5 md:gap-20">
        <div className="md:col-span-2">
          <p className="mb-8 text-base leading-relaxed" style={{ color: "var(--muted-on-dark)" }} data-reveal>
            {c.subtitle}
          </p>
          <p className="mb-8 text-xs font-mono" style={{ color: "var(--muted-on-dark)" }} data-reveal>
            {c.response}
          </p>
          <ul className="space-y-2">
            {links.map((link) => {
              const external = link.href.startsWith("http");
              return (
                <li key={link.href} data-reveal>
                  <a
                    href={link.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="flex min-h-[44px] items-center gap-3 text-sm font-mono transition-opacity hover:opacity-60"
                    style={{ color: "var(--dark-text)" }}
                  >
                    <span style={{ color: "var(--muted-on-dark)" }}>{link.icon}</span>
                    <span className="sr-only">{link.sr}: </span>
                    {link.label}
                    {external && <span className="sr-only"> {d.a11y.new_tab}</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="md:col-span-3">
          <form onSubmit={handleSubmit} className="space-y-8" aria-busy={status === "sending"}>
            {/* Honeypot: hidden from humans, Formspree drops submissions that fill it. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="contact-gotcha">Leave this field empty</label>
              <input id="contact-gotcha" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
            </div>
            <input type="hidden" name="_subject" value="Portfolio contact — polmarsol.me" />

            <div className="grid gap-8 sm:grid-cols-2">
              <div data-reveal>
                <label htmlFor="contact-name" className={labelClass} style={{ color: "var(--muted-on-dark)" }}>
                  {c.name_label}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={120}
                  autoComplete="name"
                  placeholder={c.name_placeholder}
                  className={inputClass}
                  style={inputStyle}
                />
              </div>
              <div data-reveal>
                <label htmlFor="contact-email" className={labelClass} style={{ color: "var(--muted-on-dark)" }}>
                  {c.email_label}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                  spellCheck={false}
                  placeholder={c.email_placeholder}
                  className={inputClass}
                  style={inputStyle}
                />
              </div>
            </div>

            <div data-reveal>
              <label htmlFor="contact-message" className={labelClass} style={{ color: "var(--muted-on-dark)" }}>
                {c.message_label}
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                maxLength={5000}
                placeholder={c.message_placeholder}
                className={`${inputClass} resize-y`}
                style={inputStyle}
              />
            </div>

            <p role="status" aria-live="polite" className="min-h-[1.25rem] text-sm font-mono" style={{ color: "var(--dark-text)" }}>
              {status === "success" && c.success}
              {status === "error" && c.error}
            </p>

            <button
              type="submit"
              disabled={status === "sending"}
              className="flex min-h-[44px] items-center gap-2 border px-6 py-3 text-sm font-mono uppercase tracking-widest transition-opacity hover:opacity-60 disabled:opacity-50"
              style={{ color: "var(--dark-text)", borderColor: "var(--dark-text)" }}
              data-reveal
            >
              <Send size={12} aria-hidden="true" />
              {status === "sending" ? c.sending : c.send}
            </button>
          </form>
        </div>
      </div>
    </StickySection>
  );
}
