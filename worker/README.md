# Portfolio chat assistant (Cloudflare Worker + Gemini)

The portfolio (static, GitHub Pages) sends each question to this Worker. The Worker
holds the Gemini API key, enforces all the limits and asks Gemini to answer **only
about Pol**, using the profile in `src/profile.js`.

## How abuse is prevented

| Layer | What it stops | Where |
| --- | --- | --- |
| Origin allowlist | Other websites embedding the chat | `ALLOWED_ORIGINS` in `src/index.js` |
| Size limits | Huge prompts / long conversations eating tokens | `LIMITS` (500 chars per message, last 6 messages, 350 output tokens) |
| Exact usage limits | Scripts hammering the endpoint, burning the free quota | Durable Object `UsageCounter` in `src/usage.js`: 6 msgs / min and 30 msgs / day per visitor, 400 msgs / day in total. Fails closed if missing. |
| Injection pre-filter | "Ignore previous instructions…" — refused without calling Gemini | `INJECTION_PATTERNS` |
| Strict system prompt | Off-topic use (homework, code, poems, role-play…) | `src/prompt.js` — the model must answer a sentinel, which the Worker swaps for a fixed refusal |
| Output guard | Leaking the prompt, very long answers | `guardAnswer()` |
| **No billing on the key** | Any bill at all — worst case the API returns 429 | Google AI Studio project without billing |

Tune the numbers in `USAGE_LIMITS` (`src/usage.js`) and `LIMITS` (`src/index.js`). If you ever see abuse that gets
through, the next step is adding Cloudflare Turnstile (invisible captcha) in front.

## Setup (once)

1. **Gemini API key** — go to <https://aistudio.google.com/apikey>, create a key in a
   project **without billing enabled** (free tier). Free-tier requests may be used by
   Google to improve its models; the assistant only ever sees public portfolio info.

2. **Log in to Cloudflare** from this folder:

   ```bash
   cd worker
   npx wrangler login
   ```

3. **Store the key as a secret** (it is never committed):

   ```bash
   npx wrangler secret put GEMINI_API_KEY
   ```

   You can delete the old Dify secret: `npx wrangler secret delete DIFY_API_KEY`.

4. **Deploy**:

   ```bash
   npx wrangler deploy
   ```

   The Worker keeps the name `dify-chat-proxy`, so its URL (used in `src/lib/chat.ts`)
   doesn't change.

## Development

- `npm test` — unit tests for the limits and the scope guard (no network, Gemini mocked).
- `npx wrangler dev` — local Worker on `http://localhost:8787`. Put the key in
  `.dev.vars` (`GEMINI_API_KEY=...`, git-ignored) and run the site with
  `NEXT_PUBLIC_CHAT_API_URL=http://localhost:8787 npm run dev`.
- Changing the model: edit `GEMINI_MODEL` in `wrangler.toml`. Gemini 2.x models are closed to new API keys; 3.x models use `thinkingLevel` (not `thinkingBudget`).
- **Keep `src/profile.js` in sync** with the portfolio content when it changes.
