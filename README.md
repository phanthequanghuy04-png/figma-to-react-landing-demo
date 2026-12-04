# Figma to React Landing Demo — Whitepace SaaS Landing Page

A pixel-faithful React + TypeScript + Tailwind CSS build of a Figma landing
page template, made as a portfolio demo for a **Figma → React + Tailwind
landing page** service.

**Live demo:** https://phanthequanghuy04-png.github.io/figma-to-react-landing-demo/

## Accessibility (WCAG 2.2 AA)

Audited 2026-12-05 against WCAG 2.2 AA and fixed in code — see
**[WCAG-AUDIT.md](WCAG-AUDIT.md)** for the full report (before/after numbers,
one table per issue, keyboard test log). Results: axe violations 1 rule × 34
nodes → **0**; Lighthouse Accessibility 95 → **100**; keyboard walkthrough 40
stops, no traps; no horizontal scroll at 320px. No overlay widget, no
"100% compliant" claim — this is a 1-page demo audit, not a legal certification.

## Figma source

Design: **"Whitepace — SaaS Landing Page"** by Al Razi Siam, from the Figma
Community — free for personal and commercial use under **CC BY 4.0**.

- Figma file: https://www.figma.com/community/file/1156860863353724933/whitepace-saas-landing-page
- Product in the design: Whitepace, a work-management / project-management SaaS.

Credit to the original designer is given here and in the site footer, as the
CC BY 4.0 licence requires.

## What the demo shows

The full landing page, section by section, exactly as designed in Figma:

- Sticky navbar with mobile menu
- Hero — "Get More Done with Whitepace" with a CSS-built product dashboard mockup
- Project Management, Work together, Use as Extension, Customise it to Your Needs
- Pricing with a working Monthly / Yearly toggle (yearly = −20%)
- Your work, everywhere you are · 100% your data
- Sponsors (Apple, Microsoft, Slack, Google) · Favorite apps (Zapier integrations)
- Client testimonials · "Try Whitepace today" CTA · Footer

Responsive on mobile and desktop. All illustrations are built with CSS/SVG —
no image assets — so the page loads fast with zero external dependencies
besides the Inter font.

## Stack

- React 19 + TypeScript + Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Deployed with GitHub Pages (`.github/workflows/pages.yml`)

## Run it locally

```bash
cd app
npm install
npm run dev     # dev server
npm run build   # production build (tsc + vite build)
npm run preview # preview the production build
```

## Deploy

Pushing to `main` triggers the GitHub Pages workflow, which builds `app/`
and publishes `app/dist`. The site is served at
https://phanthequanghuy04-png.github.io/figma-to-react-landing-demo/
(`vite.config.ts` sets `base: '/figma-to-react-landing-demo/'`).

## Author

**Quang Huy Phan** — Frontend Developer (React, TypeScript, Tailwind CSS,
Node.js + Express + MySQL), Hue, Vietnam.

- GitHub: https://github.com/phanthequanghuy04-png
- Fiverr: https://www.fiverr.com/quanghuyphan04 — "I will convert Figma design to React Tailwind landing page"
