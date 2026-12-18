# Laksh Shrivastava — Portfolio

Personal site for Laksh Shrivastava, Sr. Data Engineer & AI/ML Engineer.
Next.js (App Router) · TypeScript · plain CSS · Lenis smooth scroll. Deployed on Vercel.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing content

All copy, links and projects live in **`lib/content.ts`**. Components only handle layout.

- Hero line, intro, marquee words, stats and principles: `hero`, `marquee`, `about`
- Case studies: `projects`. Each one picks an illustrative visual via `visual`
- WebTalker feature section: `webtalker`
- Experience and toolkit: `experience`, `toolkit`
- Email, LinkedIn, GitHub, résumé path and status line: `site`

The résumé served by the site is `public/Laksh_Shrivastava_Resume.pdf`. Replace that file to update it.

## Structure

```
app/
  layout.tsx             fonts, metadata, JSON-LD
  page.tsx               section order
  globals.css            the whole design system
  opengraph-image.tsx    1200×630 social card (used by LinkedIn and X previews)
  icon.svg, robots.ts, sitemap.ts
components/
  Hero.tsx, Sections.tsx, Header.tsx
  Visuals.tsx            illustrative UI recreations for client work
  Effects.tsx            smooth scroll and scroll reveals
lib/content.ts           all copy
```

Client visuals are illustrative recreations. No client data is used.
