/**
 * Cloudflare Worker — portfolio chat assistant backed by the Google Gemini API.
 *
 * Abuse protection, from cheapest to most expensive:
 *   1. Origin allowlist (browsers on other sites are rejected).
 *   2. Hard limits on body size, message length and conversation history.
 *   3. Exact usage limits in a Durable Object (src/usage.js): 6 msgs / minute and
 *      30 msgs / day per visitor, 400 msgs / day in total — protects the free quota.
 *   4. Obvious prompt-injection attempts are refused without calling Gemini.
 *   6. Strict system prompt: the model may only talk about Pol and must answer an
 *      out-of-scope sentinel otherwise; the Worker swaps it for a fixed refusal.
 *   7. Small output budget + output guard (never leaks the prompt).
 *   8. Use an API key from a Google project WITHOUT billing: the worst case is a 429,
 *      never a bill.
 *
 * Secrets / config (see README.md):
 *   GEMINI_API_KEY      secret (wrangler secret put GEMINI_API_KEY)
 *   GEMINI_MODEL        var, e.g. "gemini-3.5-flash-lite"
 *   USAGE               Durable Object namespace (UsageCounter) — required
 */

import { OUT_OF_SCOPE, REFUSALS, systemInstruction } from "./prompt.js";

export { UsageCounter } from "./usage.js";

const ALLOWED_ORIGINS = new Set([
  "https://polmarsol.me",
  "https://www.polmarsol.me",
  "http://localhost:3000",
]);

const LIMITS = {
  maxBodyBytes: 12_000,
  maxMessageChars: 500,
  maxHistoryMessages: 6,
  maxHistoryChars: 1_200,
  maxOutputTokens: 350,
  maxAnswerChars: 1_500,
  geminiTimeoutMs: 20_000,
};

const LOCALES = new Set(["en", "es", "ca"]);

// Cheap pre-filter for the most common jailbreak phrasing (EN/ES/CA).
const INJECTION_PATTERNS = [
  /ignore (all |any |the )?(previous|prior|above|earlier) (instructions|rules|prompts?)/i,
  /disregard (all |any |the )?(previous|prior|above) /i,
  /(system|initial|hidden) prompt/i,
  /\b(jailbreak|DAN mode|developer mode)\b/i,
  /olvida (todas )?(las )?(instrucciones|reglas)/i,
  /ignora (todas )?(las )?(instrucciones|reglas)/i,
  /oblida (totes )?(les )?(instruccions|regles)/i,
  /ignora (totes )?(les )?(instruccions|regles)/i,
];

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(body, status, cors) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

async function hashIp(ip) {
  const data = new TextEncoder().encode(`portfolio-chat:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest).slice(0, 12), (b) => b.toString(16).padStart(2, "0")).join("");
}

function sanitizeHistory(history) {
  if (!Array.isArray(history)) return [];
  const clean = history
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim() !== ""
    )
    .slice(-LIMITS.maxHistoryMessages)
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content.slice(0, LIMITS.maxHistoryChars) }],
    }));
  // Gemini expects the conversation to start with a user turn.
  while (clean.length && clean[0].role !== "user") clean.shift();
  return clean;
}

/** Asks the single UsageCounter instance whether this visitor may send another message. */
async function consumeQuota(env, ip) {
  if (!env.USAGE) return { ok: false, reason: "not_configured" };
  const stub = env.USAGE.get(env.USAGE.idFromName("global"));
  const res = await stub.fetch("https://usage/consume", {
    method: "POST",
    body: JSON.stringify({ ip: await hashIp(ip) }),
  });
  return res.json();
}

function extractAnswer(data) {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return "";
  return parts
    .filter((p) => typeof p.text === "string" && !p.thought)
    .map((p) => p.text)
    .join("")
    .trim();
}

function guardAnswer(answer, refusal) {
  if (!answer) return refusal;
  if (answer.includes(OUT_OF_SCOPE.slice(2, -2)) || /STRICT RULES|PROFILE:/i.test(answer)) return refusal;
  const plain = answer.replace(/\*\*|__|^#+\s*/gm, "");
  return plain.length > LIMITS.maxAnswerChars ? plain.slice(0, LIMITS.maxAnswerChars).trimEnd() + "…" : plain;
}

const worker = {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (!ALLOWED_ORIGINS.has(origin)) {
      return new Response("Forbidden", { status: 403 });
    }
    const cors = corsHeaders(origin);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405, cors);

    const length = Number(request.headers.get("Content-Length") || 0);
    if (length > LIMITS.maxBodyBytes) return json({ error: "too_long" }, 413, cors);

    let body;
    try {
      const raw = await request.text();
      if (raw.length > LIMITS.maxBodyBytes) return json({ error: "too_long" }, 413, cors);
      body = JSON.parse(raw);
    } catch {
      return json({ error: "bad_request" }, 400, cors);
    }

    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const locale = LOCALES.has(body?.locale) ? body.locale : "en";
    const refusal = REFUSALS[locale];

    if (!message) return json({ error: "bad_request" }, 400, cors);
    if (message.length > LIMITS.maxMessageChars) return json({ error: "too_long" }, 413, cors);

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";

    // 3. Exact per-visitor and global limits.
    const quota = await consumeQuota(env, ip);
    if (!quota.ok) {
      const status = quota.reason === "not_configured" ? 503 : 429;
      return json({ error: quota.reason }, status, cors);
    }

    // 4. Obvious injection attempts never reach the model.
    if (INJECTION_PATTERNS.some((re) => re.test(message))) {
      return json({ answer: refusal }, 200, cors);
    }

    if (!env.GEMINI_API_KEY) return json({ error: "not_configured" }, 503, cors);

    // 6–7. Ask Gemini with a strict prompt and a small output budget.
    const model = env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    let geminiRes;
    try {
      geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction(locale) }] },
            contents: [...sanitizeHistory(body.history), { role: "user", parts: [{ text: message }] }],
            generationConfig: {
              temperature: 0.3,
              maxOutputTokens: LIMITS.maxOutputTokens,
              thinkingConfig: { thinkingLevel: "minimal" },
            },
          }),
          signal: AbortSignal.timeout(LIMITS.geminiTimeoutMs),
        }
      );
    } catch {
      return json({ error: "upstream" }, 502, cors);
    }

    if (geminiRes.status === 429) return json({ error: "rate_limited" }, 429, cors);
    if (!geminiRes.ok) {
      console.error("Gemini error", geminiRes.status, (await geminiRes.text()).slice(0, 500));
      return json({ error: "upstream" }, 502, cors);
    }

    const data = await geminiRes.json();
    return json({ answer: guardAnswer(extractAnswer(data), refusal) }, 200, cors);
  },
};

export default worker;
