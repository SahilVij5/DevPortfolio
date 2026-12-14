# Sahil Vij · Portfolio

Personal developer portfolio. Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4, MDX case studies, live GitHub and visitor data.

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in values (all optional locally)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Everything renders without env vars. Live sections (GitHub heatmap, view count, visitor map) simply stay hidden until their keys are set.

## Where things live

| What | Where |
| --- | --- |
| All copy (hero, info card, socials, about, tech, experience, projects) | `content/site.ts` |
| Case studies | `content/projects/<slug>.mdx` (slug must match `site.projects`) |
| Architecture diagrams | `<Flow />` in MDX → `components/mdx/flow.tsx` |
| Colours / grid primitives | `app/globals.css` |
| "SV" monogram geometry | `components/brand/monogram-paths.ts` (favicon: `app/icon.svg`) |
| Icon sprite | generated into `public/icons.svg` by `scripts/build-icons.mjs` (runs before every build) |
| World map land mask | `lib/world-map-data.ts` (generated, Natural Earth 1:50m) |

Adding a technology icon: add the name to `TechIcon` in `content/site.ts` **and** to the `ICONS` map in `scripts/build-icons.mjs`.

## Environment variables

| Key | Purpose |
| --- | --- |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST URL (view counter + visitor countries) |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST token (also salts visitor hashes) |
| `GITHUB_TOKEN` | GitHub token for the contributions heatmap. A fine-grained token with **no extra permissions** (public data only) works |

## Privacy

`POST /api/track` counts one visit per visitor per day. It stores only a salted SHA-256 hash of IP + user agent + date (expires after 48h); raw IPs are never stored. Bots, prefetches and cross-site requests are ignored. Country comes from Vercel's `x-vercel-ip-country` header.

## Deploy (Vercel)

1. Import the GitHub repo at vercel.com/new (framework is detected automatically).
2. Add the three env vars above for Production (and Preview if you like).
3. Deploy. Then set `site.url` in `content/site.ts` to your final domain and push.
