# Aryan Goyal — Portfolio

A premium, animation-rich personal portfolio built with **Next.js 15 (App Router) + TypeScript + Tailwind CSS**, with **Lenis** smooth scroll, **GSAP ScrollTrigger**, and **Framer Motion** powering the parallax and scroll effects. Server-rendered for strong **SEO / GEO / AEO**.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000  (hot reload while editing)
```

Production:

```bash
npm run build
npm start        # serves the optimized build
```

## Configure (2 minutes)

Copy the env template and fill it in:

```bash
cp .env.local.example .env.local
```

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your live domain — drives canonical URL, sitemap, robots, OG tags |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Makes the contact form deliver to your Gmail (see below) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional Search Console verification token |

### Contact form → your inbox
1. Sign up at **https://formspree.io** using `aryan.goyal20200@gmail.com`.
2. Create a form; copy the endpoint (e.g. `https://formspree.io/f/abcdwxyz`).
3. Put it in `.env.local` as `NEXT_PUBLIC_FORMSPREE_ENDPOINT` and redeploy.

Until that's set, the form gracefully falls back to opening the visitor's email app addressed to you — nothing is lost.

## Deploy

Easiest is **Vercel** (made by the Next.js team):
1. Push this folder to a GitHub repo.
2. Import it at https://vercel.com/new.
3. Add the env vars above in the project settings.
4. Deploy. Add your custom domain when ready.

Netlify, Cloudflare Pages, or any Node host also work.

## SEO / GEO / AEO built in
- Fully server-rendered HTML (Google + AI answer engines read all content).
- JSON-LD: `Person`, `WebSite`, `ProfessionalService`, `FAQPage`.
- `app/sitemap.ts`, `app/robots.ts`, dynamic OG image (`app/opengraph-image.tsx`).
- `public/llms.txt` for generative engines (ChatGPT, Perplexity, AI Overviews).
- Visible FAQ that mirrors the FAQ schema for answer-engine rich results.

## Project structure
```
app/            layout (metadata + JSON-LD), page, globals.css, icon, OG image, robots, sitemap
components/     all UI + animation components
lib/            site config, page content, structured-data builder
public/         llms.txt, web manifest
_legacy-static/ the original HTML/CSS/JS version (kept as a backup; not deployed)
```

## Editing content
All copy lives in `lib/content.ts` (services, process, skills, FAQ) and `lib/site.ts`
(name, role, links, email). Update those and everything — including the structured
data — updates with it.
