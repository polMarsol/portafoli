"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useChat } from "@/contexts/ChatContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { askAssistant, MAX_MESSAGE_CHARS, type ChatMessage } from "@/lib/chat";

const EASE = [0.16, 1, 0.3, 1] as const;
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ChatModal() {
  const { isOpen, close } = useChat();
  const { d, locale } = useLanguage();
  const c = d.chat;

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Open: lock scroll, focus input, close on Esc, trap Tab; on close restore focus and abort.
  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 50);

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
      abortRef.current?.abort();
      previouslyFocused?.focus?.();
    };
  }, [isOpen, close]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || isLoading) return;
    if (text.length > MAX_MESSAGE_CHARS) {
      setNotice(c.too_long);
      return;
    }

    const history = messages;
    setNotice(null);
    setInput("");
    setMessages([...history, { role: "user", content: text }]);
    setIsLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const result = await askAssistant(text, history, locale, controller.signal);
      if (result.ok) {
        setMessages((prev) => [...prev, { role: "assistant", content: result.answer }]);
      } else {
        // Drop the unanswered question so it isn't sent as history next time.
        setMessages(history);
        setInput(text);
        setNotice(
          result.error === "rate_limited"
            ? c.rate_limited
            : result.error === "daily_limit"
              ? c.daily_limit
              : result.error === "too_long"
                ? c.too_long
                : c.error
        );
      }
    } catch {
      // Aborted because the dialog closed: nothing to show.
    } finally {
      setIsLoading(false);
      abortRef.current = null;
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    send(input);
  };

  const onInputKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send(input);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-3 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          style={{ backgroundColor: "rgba(12,12,11,0.6)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)" }}
          onClick={close}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="chat-title"
            aria-describedby="chat-disclaimer"
            className="flex w-full flex-col overflow-hidden"
            style={{
              maxWidth: "min(680px, 96vw)",
              height: "min(760px, 88dvh)",
              backgroundColor: "var(--light)",
              color: "var(--light-text)",
              border: "1px solid var(--border-light)",
              borderRadius: "4px",
            }}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-2" style={{ borderBottom: "1px solid var(--border-light)" }}>
              <h2 id="chat-title" className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--muted-on-light)" }}>
                [ {c.label} ]
              </h2>
              <button
                type="button"
                onClick={close}
                className="flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] transition-opacity hover:opacity-60"
                style={{ color: "var(--light-text)" }}
              >
                {c.close} <span aria-hidden="true">✕</span>
              </button>
            </div>

            <div
              ref={scrollRef}
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-6"
            >
              {messages.length === 0 && (
                <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
                  <p className="max-w-[32ch] text-sm leading-relaxed" style={{ color: "var(--muted-on-light)" }}>
                    {c.greeting}
                  </p>
                  <ul className="flex flex-wrap justify-center gap-2">
                    {c.suggestions.map((suggestion) => (
                      <li key={suggestion}>
                        <button
                          type="button"
                          onClick={() => send(suggestion)}
                          className="min-h-[40px] rounded-full border px-4 text-xs transition-colors hover:bg-black/5"
                          style={{ borderColor: "var(--border-light)", color: "var(--light-text)" }}
                        >
                          {suggestion}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {messages.map((msg, i) => {
                const isUser = msg.role === "user";
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    style={{
                      alignSelf: isUser ? "flex-end" : "flex-start",
                      maxWidth: "85%",
                      padding: "0.62rem 1.05rem",
                      fontSize: "0.9rem",
                      lineHeight: 1.6,
                      borderRadius: "1.15rem",
                      whiteSpace: "pre-wrap",
                      overflowWrap: "anywhere",
                      ...(isUser
                        ? { backgroundColor: "var(--dark)", color: "var(--dark-text)", borderBottomRightRadius: "0.4rem" }
                        : {
                            backgroundColor: "rgba(12,12,11,0.045)",
                            color: "var(--light-text)",
                            border: "1px solid rgba(12,12,11,0.08)",
                            borderBottomLeftRadius: "0.4rem",
                          }),
                    }}
                  >
                    <span className="sr-only">{isUser ? "→ " : `${c.label}: `}</span>
                    {msg.content}
                  </motion.div>
                );
              })}

              {isLoading && (
                <div
                  className="self-start rounded-[1.15rem] rounded-bl-[0.4rem] border px-4 py-3"
                  style={{ borderColor: "rgba(12,12,11,0.08)", backgroundColor: "rgba(12,12,11,0.045)" }}
                >
                  <span className="sr-only">{c.thinking}</span>
                  <TypingDots />
                </div>
              )}
            </div>

            <form onSubmit={onSubmit} className="px-5 pb-3 pt-3" style={{ borderTop: "1px solid var(--border-light)" }}>
              {notice && (
                <p role="alert" className="mb-2 text-xs font-mono" style={{ color: "var(--light-text)" }}>
                  {notice}
                </p>
              )}
              <div className="flex items-end gap-3">
                <label htmlFor="chat-input" className="sr-only">
                  {c.input_label}
                </label>
                <textarea
                  id="chat-input"
                  ref={inputRef}
                  rows={1}
                  value={input}
                  maxLength={MAX_MESSAGE_CHARS}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={onInputKeyDown}
                  placeholder={c.placeholder}
                  className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent py-2.5 text-sm placeholder:text-[color:var(--muted-on-light)]"
                  style={{ color: "var(--light-text)", caretColor: "var(--light-text)" }}
                />
                <button
                  type="submit"
                  disabled={isLoading || input.trim() === ""}
                  className="group flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] transition-opacity disabled:opacity-40"
                  style={{ color: "var(--light-text)" }}
                >
                  {c.send}
                  <span aria-hidden="true" className="transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:translate-x-1">
                    ↗
                  </span>
                </button>
              </div>
              <p id="chat-disclaimer" className="mt-1 text-[11px]" style={{ color: "var(--muted-on-light)" }}>
                {c.disclaimer}
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function TypingDots() {
  return (
    <span aria-hidden="true" className="inline-flex items-center gap-1" style={{ color: "var(--muted-on-light)" }}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="block h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: "currentColor" }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
        />
      ))}
    </span>
  );
}
