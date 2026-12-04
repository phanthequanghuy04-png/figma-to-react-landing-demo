# Figma to React Landing Demo — Whitepace SaaS Landing Page (v2)

A pixel-faithful React + TypeScript + Tailwind CSS build of a Figma landing
page template, made as a portfolio demo for a **Figma → React + Tailwind
landing page** service.

**Live demo:** https://phanthequanghuy04-png.github.io/figma-to-react-landing-demo/

## Screenshots (v2, captured from the live build)

![Hero — desktop 1440px](docs/screenshots/v2-hero-1440.png)

| Pricing | Testimonials |
|---|---|
| ![Pricing — desktop 1440px](docs/screenshots/v2-pricing-1440.png) | ![Testimonials carousel — desktop 1440px](docs/screenshots/v2-testimonials-1440.png) |

| FAQ | Stats strip (v2 addition) |
|---|---|
| ![FAQ accordion — desktop 1440px](docs/screenshots/v2-faq-1440.png) | ![Stats strip — desktop 1440px](docs/screenshots/v2-stats-1440.png) |

Tablet (768px) — hero stays one column with a shrunken, centred dashboard
mockup whose sidebar stays visible; pricing shows 3 narrowed columns;
sponsors sit in 2 rows:

![Hero — tablet 768px](docs/screenshots/v2-hero-768.png)

![Pricing — tablet 768px](docs/screenshots/v2-pricing-768.png)

![Sponsors — tablet 768px](docs/screenshots/v2-sponsors-768.png)

Full page at 1440px: [`docs/screenshots/v2-full-page-1440.png`](docs/screenshots/v2-full-page-1440.png).
Mobile hero at 390px: [`docs/screenshots/v2-hero-390.png`](docs/screenshots/v2-hero-390.png).

## Before / after — v1 → v2

v1 is tagged [`v1`](https://github.com/phanthequanghuy04-png/figma-to-react-landing-demo/tree/v1)
in git: the same page, static. v2 is the same page, alive.

|  | v1 (static) | v2 (interactive) |
|---|---|---|
| Hero | ![Hero v1](docs/screenshots/v1-hero-1440.png) | ![Hero v2](docs/screenshots/v2-hero-1440.png) |
| Interactions | 1 — the Monthly/Yearly pricing toggle | 10+ — dashboard mini-app (tick tasks, live weekly-goal bar, today's date), scroll reveals, navbar dropdowns + scroll-spy + reading progress, testimonial carousel (dots, prev/next, 6s autoplay, pauses on hover/focus), FAQ accordion, pricing calculator (team-size slider), validated email form, theme picker, back-to-top |
| Motion | none | CSS + IntersectionObserver reveals; CSS-only testimonial carousel (Motion was removed 2026-12-05 to meet the ≤130 KB JS budget — same 6s autoplay, pause on hover/focus, prev/next, dots) |
| Accessibility | WCAG 2.2 AA audited, axe 0 violations | same, re-measured after v2 (see below) |

v1 hero detail: the date was hardcoded ("Tuesday, Dec 4") and the task list
was decoration. v2 shows today's real date and the checkboxes actually work —
ticking one updates the "18 of 24 tasks done" weekly-goal bar.

## Figma vs live

Design: **"Whitepace — SaaS Landing Page"** by Al Razi Siam, from the Figma
Community — free for personal and commercial use under **CC BY 4.0**.

- Figma file: https://www.figma.com/community/file/1156860863353724933/whitepace-saas-landing-page
- Product in the design: Whitepace, a work-management / project-management SaaS.

Credit to the original designer is given here and in the site footer, as the
CC BY 4.0 licence requires.

| # | Section in the Figma file | In the live demo | Notes |
|---|---|---|---|
| 1 | Navbar (logo + Products/Solutions/Resources/Pricing + Login + Try free) | ✅ | Dropdowns open for real (click, Esc closes, keyboard navigable) |
| 2 | Hero "Get More Done with whitepace" + dashboard image | ✅ | Dashboard is a working mini-app, not a picture |
| 3 | Project Management | ✅ | Progress bar animates on scroll |
| 4 | Work together | ✅ | Online avatars pulse; collaborator count is live state |
| 5 | Use as Extension (navy) | ✅ | "Clip page" button shows a "Saved to Whitepace" toast |
| 6 | Customise it to Your Needs | ✅ | Theme picker actually re-colours the preview |
| 7 | Pricing (Free $0 / Personal $11.99 / Organization $49.99, "Most Popular" on Personal) | ✅ | Distinct feature lists per plan (the template listed the same 6 features 3×); count-up prices; team-size calculator |
| 8 | Your work, everywhere you are (navy, devices) | ✅ | Typo fixed: "Try Taskey free" → "Try Whitepace free" |
| 9 | 100% your data (encryption) | ✅ | Terminal types its lines in sequence |
| 10 | Our sponsors (Apple, Microsoft, Slack, Google) | ✅ | SVG wordmarks, `role="img"`, 60% → 100% opacity on hover |
| 11 | Work with Your Favorite Apps (navy) | ✅ | Real app logos (Simple Icons, CC0 — see Credits) instead of letter tiles |
| 12 | Testimonials (3 cards, middle card navy) | ✅ | Real carousel; 3 distinct people instead of the template's one person ×3 |
| 13 | Try Whitepace today (CTA, navy) | ✅ | Email form with real validation (`aria-invalid`, error announced) |
| 14 | Footer | ✅ | Focus rings; links to the Figma source and this repo |
| — | FAQ | ➕ v2 addition | Not in the Figma file — 6 questions, one open at a time |
| — | Stats strip after the hero | ➕ v2 addition | Not in the Figma file — 4 numbers, **illustrative demo figures** |
| — | Pricing calculator (team-size slider) | ➕ v2 addition | Not in the Figma file — Organization is $49.99 for 5 members, then $5 per extra member |

**Deliberate deviations from the template** (all noted, none silent):

- **Typos fixed from the original template:** "What Our Clients Says" →
  "What Our Clients Say", "Extention" → "Extension", "Try Taskey free" →
  "Try Whitepace free". Layout, colours and spacing stay pixel-faithful;
  the English is corrected because clients read it.
- **Button blue darkened from `#4F9CF9` to `#1D6AE5` to meet WCAG AA.**
  White text on the Figma blue was 2.81:1; on `#1D6AE5` it is 4.95:1.
  `#4F9CF9` is kept for decoration (icons, rules) where no text sits on it.
- **Stats are illustrative demo figures**, not real Whitepace metrics — the
  page says so under the numbers ("Illustrative demo figures").

## Measured performance — no invented numbers

Measured 2026-12-05 with Lighthouse 13.7.0 (CLI) against a local production
build served by `vite preview`, in headless Chromium. Full reports:
[`docs/lighthouse/mobile.report.html`](docs/lighthouse/mobile.report.html) and
[`docs/lighthouse/desktop.report.html`](docs/lighthouse/desktop.report.html)
(JSON alongside).

|  | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| **Mobile** | **99** | **100** | **96** | **100** |
| **Desktop** | **100** | **100** | **96** | **100** |

Mobile detail: FCP 1.4s, LCP 1.4s, TBT 120ms, CLS 0, Speed Index 1.4s.
Desktop detail: FCP 0.4s, LCP 0.5s, TBT 0ms, CLS 0.001, Speed Index 0.7s.
(Mobile Performance was 97 on the first run after the carousel change and
99 on the two re-runs — normal run-to-run variance on this machine; the
99 above is from the final run, reports saved alongside.)

- **axe-core: 0 violations** (Critical/Serious: 0) — run against the same
  served build, full page. See **[WCAG-AUDIT.md](WCAG-AUDIT.md)** for the
  v1 audit report (axe 34 nodes → 0, Accessibility 95 → 100, 40-stop
  keyboard walkthrough, no horizontal scroll at 320px).
- **Best Practices is 96, not 100**, because of one console error in this
  test environment only: the Google Fonts request fails through the sandbox
  egress proxy (`ERR_TUNNEL_CONNECTION_FAILED`). On a normal network the
  font loads and the error does not occur. It is an environment artefact,
  not a site bug — recorded honestly rather than hidden.
- **Bundle (gzip, measured from the production build):** total JS
  **87.2 KB** (independent `gzip -c` measurement; Vite reports 88.11 KB
  for the same chunk) — a single chunk, **under the ≤130 KB budget**.
  Previously 141.75 KB (main 86.77 KB + lazy-loaded Motion chunks ~55 KB).
  The FAQ accordion was converted from Motion to a CSS-only height
  transition first (mobile Performance 94 → 98, TBT 290ms → 140ms); on
  2026-12-05 the testimonial carousel was converted the same way — a CSS
  keyframe entry animation (`.carousel-slide` in `index.css`, keyed by
  slide index) — and the `motion` dependency was removed entirely. Same
  carousel behaviour kept and verified live: 6s autoplay, pause on
  hover/focus, prev/next buttons, dots, no autoplay under
  `prefers-reduced-motion`; axe 0 violations after the change.
- **Responsive / reflow:** no horizontal overflow at 390px, 768px or
  1440px (measured `documentElement.scrollWidth === innerWidth` at all
  three widths — WCAG 1.4.10). Tablet layout: hero 1 column with a
  600px centred mockup and visible sidebar, pricing 3 narrowed columns,
  sponsors 2 rows.
- **SEO:** Open Graph tags + Twitter card (`summary`) + JSON-LD
  (`SoftwareApplication`) in `index.html`. There is **no `og:image`**: the
  demo ships zero raster images, and referencing an image that does not
  exist would be worse than omitting the tag.

## What this demo proves (skills demonstrated)

- **Pixel-perfect Figma → React** — same sections, order, tokens
  (`#043873`, `#4F9CF9`, `#FFE492`, `#A7CEFC`, Inter) and spacing as the
  file; the Figma-vs-live table above is the evidence.
- **Responsive on 3 devices** — mobile 390px / tablet 768px (its own
  layout, not just "mobile stretched") / desktop 1440px.
- **CSS-only animation** — scroll reveals (IntersectionObserver +
  CSS), hero entrance, count-ups, and a CSS-only testimonial carousel
  (Motion was removed 2026-12-05 — see the bundle note above).
- **WCAG 2.2 AA** — skip link, visible focus rings on light and dark
  backgrounds, 4.5:1+ text contrast, correct ARIA, `prefers-reduced-motion`
  respected everywhere, axe 0 violations.
- **Form validation** — CTA email field: bad format → inline error +
  `aria-invalid` + `role="alert"`; valid → success state (no data leaves
  the browser; it is a demo).
- **Pricing calculator** — team-size slider recomputes the Organization
  price live, with `aria-live` announcements.

## How it was built (4 steps)

1. **Tokens first** — read the Figma values (colours, font, spacing) into
   Tailwind theme tokens; build the page section by section with reusable
   components (`FeatureSection`, `Reveal`, `Swash`).
2. **Make it live** — replace decoration with state: the dashboard
   mini-app, carousel, accordion, calculator and form, all in
   `app/src/data/content.ts` + small hooks (`useReveal`, `useCountUp`) so
   copy and logic stay separate from layout.
3. **Make it accessible** — skip link, focus-visible rings, contrast fixes
   (the `#1D6AE5` blue), ARIA on every interactive widget, reduced-motion
   support; then measure with axe-core and fix to 0 violations.
4. **Measure, then ship** — Lighthouse mobile + desktop on the production
   build, fix what the numbers point at (the FAQ and carousel CSS-only
   conversions above), record the real scores in this README, and deploy
   to GitHub Pages.

## Credits

- Design: "Whitepace — SaaS Landing Page" by Al Razi Siam, Figma Community,
  CC BY 4.0.
- App logos in "Work with Your Favorite Apps": brand icons from
  [Simple Icons](https://simpleicons.org) (CC0 1.0), drawn as inline SVG.
- Sponsor wordmarks are simplified SVG/text redraws, not official assets.

## Stack

- React 19 + TypeScript + Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- No animation library — all motion is CSS + IntersectionObserver
  (Motion was removed 2026-12-05 to meet the ≤130 KB JS budget)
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
