// Client for the portfolio chat Worker (Cloudflare), which calls Gemini.
// The Worker holds the API key and enforces all limits; this only knows its URL.

import type { Locale } from "@/i18n/config";

export const CHAT_API_URL =
  process.env.NEXT_PUBLIC_CHAT_API_URL || "https://dify-chat-proxy.chatbotpolto.workers.dev";

/** Must match LIMITS.maxMessageChars in worker/src/index.js. */
export const MAX_MESSAGE_CHARS = 500;
const MAX_HISTORY = 6;

export type ChatMessage = { role: "user" | "assistant"; content: string };

export type ChatError = "rate_limited" | "daily_limit" | "too_long" | "error";

export type ChatResult = { ok: true; answer: string } | { ok: false; error: ChatError };

export async function askAssistant(
  message: string,
  history: ChatMessage[],
  locale: Locale,
  signal?: AbortSignal
): Promise<ChatResult> {
  try {
    const res = await fetch(CHAT_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, locale, history: history.slice(-MAX_HISTORY) }),
      signal,
    });
    const data = (await res.json().catch(() => ({}))) as { answer?: string; error?: string };

    if (res.ok && typeof data.answer === "string") return { ok: true, answer: data.answer };
    if (data.error === "rate_limited" || data.error === "daily_limit" || data.error === "too_long") {
      return { ok: false, error: data.error };
    }
    return { ok: false, error: "error" };
  } catch (err) {
    if ((err as Error).name === "AbortError") throw err;
    return { ok: false, error: "error" };
  }
}
