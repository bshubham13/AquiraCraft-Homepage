# AquiraCraft — Homepage

The AquiraCraft homepage: an editorial, warm-cream and terracotta site for
interactive celebration experiences. Everything a visitor can open is real —
preview buttons point at the live products, and every "Create" action opens the
AquiraCraft inbox with a prefilled subject.

## Live experiences

- Birthday Experience — https://wishora.aquicraft.workers.dev/
- Valentine's Week — https://aquira-valentine-week.aquicraft.workers.dev/

## This repository

- `web/` — the source app (Vite + React + TypeScript + Tailwind v4 + GSAP + Lenis)
- `web/public/shots/` — real screenshots of the live products shown on the page
- `web/public/og.png` — social share image
- `.github/workflows/deploy.yml` — builds `web/` and publishes `web/dist` to GitHub Pages

## Development

```bash
cd web
npm install
npm run dev      # local dev server
npm run build    # production build → web/dist
npm run lint
```

## Where to edit

- Prices, links, FAQ and contact details: `web/src/data/site.ts`
  (the email address and every prefilled mailto subject live at the top of that file)
- Page sections: `web/src/components/`
- Colours and type scale: `web/src/styles/theme.css`
- Spark particle engine (lantern finale): `web/src/lib/sparkEngine.ts`
- Silk light background: `web/src/components/SilkBackground.tsx`

## Contact

aquiracraft@gmail.com
