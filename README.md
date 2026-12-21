# AquiraCraft Homepage

**Interactive celebration experiences, crafted with emotion.**

AquiraCraft turns celebrations into interactive web experiences — not
generic greeting pages, but small cinematic moments someone can open,
explore, and remember. A customer orders a personal digital surprise
for someone they love; the recipient opens a link and lives a journey
made only for them.

## Experiences

- **Birthday Experience** — an interactive birthday journey with
  animated scenes and playful moments.
- **Valentine's Week** — a romantic, day-by-day interactive
  experience.

## This repository

The AquiraCraft homepage / listing site: an extremely premium,
advance-modern frontend with 3D, motion graphics, and transparent
glass UI. The core idea is **"Open the surprise"** — the product
itself is the hero, with a live interactive demo, a cinematic scroll
journey, experience listings, a personalization studio preview,
transparent pricing, and trust-building FAQ.

Design direction: warm cream, terracotta to deep pink, elegant serif
typography, golden sparks, glass depth, and choreographed motion.
Mobile performance is a design requirement, not an afterthought.

## Status

Work in progress. Design and content are evolving; prices and contact
details live in one editable data file.

## Development

The source app lives in `web/` (Vite + React + TypeScript + Tailwind v4).
The build writes the static site to the repository root (`index.html` and
`assets/`) because GitHub Pages serves this repo from `main` / root.

```bash
cd web
npm install
npm run dev      # local dev server
npm run build    # production build → repo root
npm run lint
```

- Prices, links, FAQ and contact details: `web/src/data/site.ts`
- Page sections: `web/src/components/`
- Spark particle engine: `web/src/lib/sparkEngine.ts`
- Silk WebGL background: `web/src/components/SilkBackground.tsx`

## Author

Built by **Shubham Bhosale** — Java Backend Engineer and creator,
Pune, India.

- Portfolio: https://shubham-bhosale-portfolio.pages.dev
- GitHub: https://github.com/bshubham13
