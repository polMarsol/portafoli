# Dify chat proxy (Cloudflare Worker)

Tiny proxy that hides the Dify API key. The portfolio (GitHub Pages, static) calls
this Worker, and the Worker calls Dify and streams the answer back.

## Deploy

1. Install Wrangler if needed and log in to Cloudflare:

   ```bash
   npm install -g wrangler   # or use npx wrangler ...
   wrangler login
   ```

2. From this `worker/` folder, set your Dify API key as a secret (you'll be
   prompted to paste it — it never gets committed):

   ```bash
   cd worker
   npx wrangler secret put DIFY_API_KEY
   ```

   Get the key in Dify: open your app → **API Access** → **API Key**.

3. Deploy:

   ```bash
   npx wrangler deploy
   ```

   Wrangler prints the URL, e.g. `https://dify-chat-proxy.<your-subdomain>.workers.dev`.

4. Put that URL in the frontend: set `NEXT_PUBLIC_CHAT_API_URL` (build env / GitHub
   Actions variable) **or** edit the fallback constant in `src/lib/chat.ts`.

## Notes

- Allowed origins are configured at the top of `src/index.js`. Update them if your
  domain changes.
- Local dev: `npx wrangler dev` serves the Worker at `http://localhost:8787`.
