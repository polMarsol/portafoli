# polmarsol.me

Personal portfolio of Pol Marsol Torras — Software Developer, AI & Machine Learning.

- **Stack:** Next.js 16 (App Router, static export), React 19, Tailwind CSS 4, Framer Motion.
- **Hosting:** GitHub Pages, deployed by `.github/workflows/deploy.yml` on every push to `master`.
- **Languages:** English at `/`, Spanish at `/es/`, Catalan at `/ca/`.
- **Chat assistant:** Cloudflare Worker + Gemini API in [`worker/`](worker/README.md).
- **Contact form:** Formspree.

## Development

```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build      # static site in out/
```

## Where things live

| What | File |
| --- | --- |
| All copy (EN / ES / CA) | `src/data/translations.ts` — ES and CA must have the same keys as EN (enforced by TypeScript) |
| Projects, skills, contact links | `src/data/projects.ts` |
| Project images | `public/projects/*.webp` (≈1200 px wide WebP) |
| SEO metadata, JSON-LD | `src/lib/seo.ts` |
| Locale routing | `src/i18n/config.ts`, `src/app/(en)/`, `src/app/[lang]/` |
| Chat assistant knowledge | `worker/src/profile.js` (keep in sync with the site) |

### Adding a project

1. Add an entry to `projects` in `src/data/projects.ts`.
2. Add its copy under `projects.items.<id>` for **en**, **es** and **ca** in `translations.ts`.
3. Put a WebP image in `public/projects/` (e.g. `magick in.jpg -resize 1200x -strip -quality 78 out.webp`).
4. Mention it in `worker/src/profile.js` so the assistant knows about it.
