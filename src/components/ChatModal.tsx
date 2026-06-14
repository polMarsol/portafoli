"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useChat } from "@/contexts/ChatContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { streamChat } from "@/lib/chat";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

type Message = { role: "user" | "assistant"; content: string };

export default function ChatModal() {
  const { isOpen, close } = useChat();
  const { t } = useLanguage();

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  const conversationIdRef = useRef("");
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close on Esc + lock body scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 300);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isOpen, close]);

  // Auto-scroll to the latest message
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    const text = input.trim();
    if (!text || isStreaming) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: text }, { role: "assistant", content: "" }]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    const appendToLast = (chunk: string) =>
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = {
          role: "assistant",
          content: next[next.length - 1].content + chunk,
        };
        return next;
      });

    const setLast = (content: string) =>
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = { role: "assistant", content };
        return next;
      });

    try {
      for await (const ev of streamChat(text, conversationIdRef.current, controller.signal)) {
        if (ev.type === "chunk") {
          if (ev.conversationId) conversationIdRef.current = ev.conversationId;
          appendToLast(ev.text);
        } else if (ev.type === "end") {
          if (ev.conversationId) conversationIdRef.current = ev.conversationId;
        } else if (ev.type === "error") {
          setLast(t("chat.error"));
        }
      }
      // Network or parsing issue left the bubble empty
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.role === "assistant" && last.content === "") {
          const next = [...prev];
          next[next.length - 1] = { role: "assistant", content: t("chat.error") };
          return next;
        }
        return prev;
      });
    } catch {
      setLast(t("chat.error"));
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  };

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          style={{
            backgroundColor: "rgba(12,12,11,0.6)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
          }}
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={t("chat.label")}
        >
          <motion.div
            className="flex w-full flex-col overflow-hidden"
            style={{
              maxWidth: "min(680px, 92vw)",
              height: "min(760px, 86vh)",
              backgroundColor: "var(--light)",
              border: "1px solid var(--border-light)",
              borderRadius: "4px",
            }}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-5 py-4"
              style={{ borderBottom: "1px solid var(--border-light)" }}
            >
              <span
                className="font-mono text-xs uppercase tracking-[0.14em]"
                style={{ color: "var(--muted-on-light)" }}
              >
                [ {t("chat.label")} ]
              </span>

              <button
                onClick={close}
                aria-label={t("chat.close")}
                className="group flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors"
                style={{ color: "var(--muted-on-light)" }}
              >
                <span className="relative block overflow-hidden">
                  <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                    {t("chat.close")}
                  </span>
                  <span
                    className="absolute left-0 top-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
                    style={{ color: "var(--light-text)" }}
                  >
                    {t("chat.close")}
                  </span>
                </span>
                <span className="transition-transform duration-500 ease-out group-hover:rotate-90">
                  ✕
                </span>
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-6">
              {messages.length === 0 && (
                <div className="flex flex-1 items-center justify-center px-6 text-center">
                  <p
                    className="max-w-[28ch] text-sm leading-relaxed"
                    style={{ color: "var(--muted-on-light)" }}
                  >
                    {t("chat.greeting")}
                  </p>
                </div>
              )}

              {messages.map((msg, i) => {
                const isUser = msg.role === "user";
                const isLast = i === messages.length - 1;
                const showTyping = !isUser && isLast && isStreaming && msg.content === "";

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    style={{
                      alignSelf: isUser ? "flex-end" : "flex-start",
                      maxWidth: "80%",
                      padding: "0.62rem 1.05rem",
                      fontSize: "0.9rem",
                      lineHeight: 1.6,
                      borderRadius: "1.15rem",
                      ...(isUser
                        ? {
                            backgroundColor: "var(--dark)",
                            color: "var(--dark-text)",
                            borderBottomRightRadius: "0.4rem",
                          }
                        : {
                            backgroundColor: "rgba(12,12,11,0.045)",
                            color: "var(--light-text)",
                            border: "1px solid rgba(12,12,11,0.07)",
                            borderBottomLeftRadius: "0.4rem",
                          }),
                    }}
                  >
                    {showTyping ? (
                      <TypingDots />
                    ) : (
                      <span style={{ whiteSpace: "pre-wrap" }}>{msg.content}</span>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Input */}
            <div
              className="flex items-center gap-3 px-5 py-4"
              style={{ borderTop: "1px solid var(--border-light)" }}
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder={t("chat.placeholder")}
                disabled={isStreaming}
                className="flex-1 bg-transparent py-2 text-sm outline-none placeholder:opacity-40 disabled:opacity-50"
                style={{ color: "var(--light-text)", caretColor: "var(--light-text)" }}
              />
              <button
                onClick={send}
                disabled={isStreaming || input.trim() === ""}
                aria-label={t("chat.send")}
                className="group flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] transition-opacity disabled:opacity-30"
                style={{ color: "var(--light-text)" }}
              >
                {t("chat.send")}
                <span className="transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1" style={{ color: "var(--muted-on-light)" }}>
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
