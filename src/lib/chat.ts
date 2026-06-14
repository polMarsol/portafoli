// Client for the Dify chat proxy (Cloudflare Worker).
// The Worker holds the secret API key; here we only know its public URL.

// Set NEXT_PUBLIC_CHAT_API_URL at build time, or replace the fallback below
// with your deployed Worker URL.
export const CHAT_API_URL =
  process.env.NEXT_PUBLIC_CHAT_API_URL ||
  "https://dify-chat-proxy.chatbotpolto.workers.dev";

export type ChatStreamEvent =
  | { type: "chunk"; text: string; conversationId?: string }
  | { type: "end"; conversationId?: string }
  | { type: "error"; message: string };

// Stable anonymous id per visitor, so Dify can group conversations.
export function getVisitorId(): string {
  if (typeof window === "undefined") return "portfolio-visitor";
  const key = "chat_visitor_id";
  let id = localStorage.getItem(key);
  if (!id) {
    id = `visitor-${Math.random().toString(36).slice(2)}-${Date.now()}`;
    localStorage.setItem(key, id);
  }
  return id;
}

/**
 * Sends a message and yields streaming events as the answer arrives.
 * Parses Dify's SSE format: lines like `data: {"event":"message","answer":"..."}`.
 */
export async function* streamChat(
  query: string,
  conversationId: string,
  signal?: AbortSignal,
): AsyncGenerator<ChatStreamEvent> {
  const res = await fetch(CHAT_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query,
      conversation_id: conversationId,
      user: getVisitorId(),
    }),
    signal,
  });

  if (!res.ok || !res.body) {
    yield { type: "error", message: `HTTP ${res.status}` };
    return;
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith("data:")) continue;

      const payload = trimmed.slice(5).trim();
      if (!payload) continue;

      let ev: {
        event?: string;
        answer?: string;
        conversation_id?: string;
        message?: string;
      };
      try {
        ev = JSON.parse(payload);
      } catch {
        continue;
      }

      if ((ev.event === "message" || ev.event === "agent_message") && ev.answer) {
        yield { type: "chunk", text: ev.answer, conversationId: ev.conversation_id };
      } else if (ev.event === "message_end") {
        yield { type: "end", conversationId: ev.conversation_id };
      } else if (ev.event === "error") {
        yield { type: "error", message: ev.message || "Unknown error" };
      }
    }
  }
}
