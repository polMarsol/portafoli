/**
 * Cloudflare Worker — proxy for the Dify chat API.
 *
 * Keeps the Dify API key secret (set via `wrangler secret put DIFY_API_KEY`).
 * The static portfolio (GitHub Pages) calls this Worker; the Worker calls Dify
 * and streams the SSE response straight back to the browser.
 */

const ALLOWED_ORIGINS = [
  "https://polmarsol.me",
  "https://www.polmarsol.me",
  "http://localhost:3000",
];

function corsHeaders(origin) {
  const allow = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    if (request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405, headers: cors });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return new Response("Bad Request", { status: 400, headers: cors });
    }

    const { query, conversation_id, user } = body;
    if (!query || typeof query !== "string") {
      return new Response("Missing query", { status: 400, headers: cors });
    }

    const difyRes = await fetch("https://api.dify.ai/v1/chat-messages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.DIFY_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: {},
        query,
        response_mode: "streaming",
        conversation_id: conversation_id || "",
        user: user || "portfolio-visitor",
      }),
    });

    // Pipe the SSE stream straight through, adding CORS headers.
    return new Response(difyRes.body, {
      status: difyRes.status,
      headers: {
        ...cors,
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  },
};
