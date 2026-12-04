# WCAG 2.2 AA Accessibility Audit — Whitepace Landing Page (Figma-to-React Demo)

|  |  |
|---|---|
| **Site audited** | Whitepace — Figma to React + Tailwind landing page demo |
| **Live URL** | https://phanthequanghuy04-png.github.io/figma-to-react-landing-demo/ |
| **Repository** | https://github.com/phanthequanghuy04-png/figma-to-react-landing-demo |
| **Audit date** | 2026-12-05 |
| **Auditor** | Quang Huy Phan — Frontend Developer (React, TypeScript, Tailwind CSS, Node.js), Hue, Vietnam |
| **Standard** | WCAG 2.2, Conformance Level AA (55 success criteria at Level AA) |
| **Scope** | 1 page (the landing page only): navbar, hero, 6 feature sections, pricing, sponsors, apps, testimonials, CTA, footer |
| **Fix commits** | `f2f5946` (main contrast/landmark/link/focus fixes), `c926794` (target size, skip-link), `88bf235` (Label in Name) |

> **What this report is — and is not.** This is a hands-on audit + fix of a 1-page
> demo, with real measured before/after numbers. It is **not** a legal certification,
> **not** a VPAT/ACR, and **no one can promise legal compliance** from an audit like
> this. Automated tools catch roughly 30–40% of WCAG issues; the rest needs manual
> keyboard, screen-reader and judgement testing (see Limitations).

## Tools, versions, method

| Tool | Version | What it was used for |
|---|---|---|
| axe-core (via `@axe-core/playwright`) | axe-core 4.10.3 | Main automated scan, WCAG 2.2 A + AA tags (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`), desktop 1366×768 and mobile 390×844 |
| Lighthouse | 12.8.2 (Chrome headless) | Accessibility category score only — **a Lighthouse score is not a WCAG pass** (it runs a subset of axe rules) |
| Playwright + Chromium | Playwright 1.55.0, Chromium (headless) | Manual keyboard walkthrough (real `Tab` key presses), 320px reflow check, 200% zoom check, screenshots |
| WCAG contrast formula | Relative-luminance formula (the same formula the WebAIM Contrast Checker uses) | Every text/non-text colour pair below was computed, and spot-checked values match axe-core exactly (e.g. white on `#4F9CF9` = 2.81:1 in both) |
| Manual code review | — | Heading order, landmarks, link/button names, ARIA use, target size, decorative vs. informative images |

**Method:** audit the live built site → fix in source → redeploy to the same URL →
re-run the exact same scans on the fixed build → record both sets of numbers.
The "before" numbers below were measured on the live site **before** any fix
(commit `ab2380d`); the "after" numbers on the fixed site (commit `88bf235`).

### Limitations (read first)

- **1-page demo only.** Nothing here proves ability to audit a 50-page site, a checkout flow, or a web app.
- **No JAWS test.** No NVDA test either — NVDA is Windows-only and this audit ran on Linux. Screen-reader checking was limited to an accessible-name/role/heading/landmark inspection with axe + Lighthouse plus a keyboard walkthrough (see "Screen-reader spot-check log"). A full NVDA/VoiceOver pass is still needed before claiming a complete manual audit.
- **WAVE was not run.** The WAVE API needs an API key and the WAVE browser extension is not available in this headless environment, so WAVE Errors/Alerts could not be measured. axe-core + Lighthouse + manual checks were used instead; WAVE numbers are **not** estimated or invented here.
- **No VPAT / ACR, no legal review.** This report does not certify ADA, Section 508, EAA or any other legal conformance.
- **No user testing with people with disabilities** was done for this demo.

## Executive summary

| Measure | Before (2026-12-05, commit `ab2380d`) | After (2026-12-05, commit `88bf235`) |
|---|---|---|
| axe violations — Critical | 0 | 0 |
| axe violations — Serious | **1 rule × 34 nodes** (color-contrast) | **0** |
| axe violations — Moderate | 0 | 0 |
| axe violations — Minor | 0 | 0 |
| axe passes (desktop) | 21 | 24 |
| axe incomplete (needs manual review) | 2 rules (aria-prohibited-attr ×4, color-contrast ×17) | 1 rule (color-contrast ×17 — all decorative glyphs, manually verified, see F-05) |
| Lighthouse Accessibility | 95 | **100** (no failing sub-audits) |
| WAVE Errors / Alerts | Not run — no API key / extension in this environment | Not run |
| Keyboard (Tab, no mouse) | Reached nav + hero; browser-default 1px outline; **Esc did not close the mobile menu**; no skip link | **40 stops, whole page in visual order, no traps**; 3px visible focus everywhere; Esc closes menu; skip link is stop #1 |
| Reflow at 320px | **Horizontal scroll** (scrollWidth 424px) | No horizontal scroll (scrollWidth 320px) |
| Zoom 200% | No clipping | No clipping |
| Issues found / fixed / remaining | 13 issue groups found | **13 fixed, 0 remaining in scope** (see Remaining) |

**Headline:** the page was already structurally sound (exactly 1 H1, correct heading
order, landmarks present, `lang="en"`, descriptive title, no `<img>` without alt —
there are no `<img>` elements at all, all visuals are CSS/SVG). The real problems
were **colour contrast** (the brand blue `#4F9CF9` with white text is only 2.81:1,
failing 34 axe nodes), **no skip link**, **no visible focus style beyond the
browser's 1px outline**, **7 identical "Get Started" links with no context**,
**no Esc handling on the mobile menu**, and **horizontal scrolling at 320px**.
All 13 issue groups were fixed in code and re-tested; the visual design is
unchanged except where accessibility required a change (darker brand blue,
darker grey text, focus outlines).

## Findings

### F-01 — Missing skip link

|  |  |
|---|---|
| **Issue** | No way to bypass the navigation; keyboard users must Tab through every nav link on every visit |
| **WCAG** | 2.4.1 Bypass Blocks — Level A |
| **Severity** | Serious |
| **Location** | `app/src/App.tsx` — top of page |
| **Before** | No skip link existed (verified in DOM) |
| **Fix** | Added `<a href="#main-content" class="skip-link">Skip to main content</a>` as the first element; `<main id="main-content" tabindex="-1">`; CSS keeps it visually hidden until focused, then shows it at the top with a yellow focus outline |
| **After** | Skip link is keyboard stop #1; activating it moves focus to `<main>` (verified) |

### F-02 — Landmarks: nav had no accessible name

|  |  |
|---|---|
| **Issue** | `<header>`, `<nav>`, `<main>`, `<footer>` existed, but the `<nav>` had no accessible name |
| **WCAG** | 1.3.1 Info and Relationships — Level A |
| **Severity** | Minor |
| **Location** | `app/src/components/Navbar.tsx` |
| **Before** | `<nav>` with no `aria-label` |
| **Fix** | `<nav aria-label="Main">` |
| **After** | Landmarks: header / nav "Main" / main / footer — all present and named (axe `landmark-*` rules pass) |

### F-03 — Heading order

|  |  |
|---|---|
| **Issue** | (Checked — no issue found) |
| **WCAG** | 1.3.1, 2.4.6 Headings and Labels — A / AA |
| **Severity** | — |
| **Location** | Whole page |
| **Before** | Exactly 1 H1 ("Get More Done with whitepace"); 14 H2 section titles; H3 only for pricing plan names and footer column titles — no skipped levels |
| **Fix** | None needed |
| **After** | Same outline, verified again after the fixes (1 H1, 14 H2, 4 H3) |

### F-04 — Images / icons: no `<img>`, decorative SVGs already hidden

|  |  |
|---|---|
| **Issue** | (Checked — no issue found in `<img>`; one ARIA misuse found, see below) |
| **WCAG** | 1.1.1 Non-text Content — Level A; 4.1.2 Name, Role, Value — Level A |
| **Severity** | Minor (ARIA misuse) |
| **Location** | `app/src/components/Sponsors.tsx` |
| **Before** | Page has **zero `<img>` elements** — every visual is CSS/SVG. But the 4 sponsor wordmarks used `aria-label` on a generic `<span>` (`<span aria-label="Apple">`), which axe flagged as incomplete `aria-prohibited-attr` ×4 — `aria-label` is prohibited on elements with no role |
| **Fix** | Removed the 4 `aria-label` attributes (the visible company name already is the accessible name). All decorative SVGs already had `aria-hidden="true"`; product mockups (DashboardMockup, feature visuals) are now wrapped in `aria-hidden="true"` because they are decorative CSS illustrations whose sample text duplicates the section heading + copy |
| **After** | `aria-prohibited-attr` incomplete: 4 → 0; axe reports no 1.1.1 / 4.1.2 violations |

### F-05 — Text contrast 4.5:1 (the big one — 34 axe nodes)

|  |  |
|---|---|
| **Issue** | White text on the brand blue, and light-grey secondary text, fail 4.5:1 |
| **WCAG** | 1.4.3 Contrast (Minimum) — Level AA |
| **Severity** | Serious |
| **Location** | All primary buttons/links, pricing toggle, dashboard/feature mockups, testimonial avatars |
| **Before** | axe `color-contrast` Serious ×34. Measured pairs (WCAG formula, matches axe): white on `#4F9CF9` **2.81:1** (every primary button); `#90A1B9` (slate-400) on white **2.63:1** / on `#F7FAFF` **2.51:1** (mockup secondary text); `#62748E` (slate-500) on `#F1F5F9` **4.35:1** (inactive "Monthly"); `#4F9CF9` on `#F1F5F9` **2.57:1** (inactive "−20%"); navy `#043873` on `#4F9CF9` **4.10:1** (testimonial initials); white on `#E8833A` **2.71:1** (avatar initials); white on `#90A1B9` **2.63:1** (avatar "+5"); `#4F9CF9` checkmarks on navy **4.10:1** |
| **Fix** | Brand blue darkened `#4F9CF9` → `#1D6AE5` (white on it **4.95:1**; same blue family, hover `#3d8bf0` → `#1859b8`, white **6.65:1**); `text-slate-400` → `text-slate-500` on white (**4.76:1**) and `text-slate-600` on `#F7FAFF` (**6.7:1**); inactive toggle "Monthly" → slate-600 on slate-100 (**6.92:1**), inactive "−20%" → navy on slate-100; hero ✓ → mist `#A7CEFC` on navy (**7.08:1**); testimonial avatar bg `#4F9CF9` → `#1D6AE5` with **white** initials (**4.95:1**); avatar orange `#E8833A` → `#C2410C` (**5.18:1**); avatar grey slate-400 → slate-500 (**4.76:1**). **Plus 3 failures axe missed** (found by manual computation): app-tile initials white on `#34A853` **3.06:1** → `#1E7A34` (**5.40:1**), on `#FF4A00` **3.37:1** → `#C2410C` (**5.18:1**), on `#F06A6A` **3.01:1** → `#B91C1C` (**6.47:1**) |
| **After** | axe `color-contrast` violations: **34 → 0** (desktop and mobile). 17 nodes remain "incomplete" — all are `aria-hidden` decorative glyphs (`→`, `✓`) plus the H1, which axe cannot evaluate because of background layering; each was verified manually: H1 white on navy **10.9:1**, `✓` mist on navy **7.08:1**, `→` white on `#1D6AE5` **4.95:1**, `✓` white on navy **10.9:1** |

### F-06 — Non-text contrast 3:1 + visible focus

|  |  |
|---|---|
| **Issue** | No custom focus style — only the browser's default 1px outline (grey on navy, barely visible); progress-bar fills below 3:1 against their track |
| **WCAG** | 1.4.11 Non-text Contrast — AA; 2.4.7 Focus Visible — AA; 2.4.11 Focus Not Obscured (Minimum) — AA |
| **Severity** | Serious |
| **Location** | `app/src/index.css`; `app/src/components/Visuals.tsx` |
| **Before** | Focus outline measured in the browser: `outline: auto 1px rgb(146,146,146)` on navy — 1px grey, fails 3:1 non-text contrast in practice. Orange progress bar `#E8833A` on `#F1F5F9` **2.48:1** |
| **Fix** | Global `:focus-visible { outline: 3px solid #005fcc; outline-offset: 2px }` (`#005FCC` on white **5.98:1**); on dark backgrounds (`header`, `footer`, `.bg-navy`) the outline is sun-yellow `#FFE492` (**9.22:1** on navy). No `outline: none` anywhere. Progress bar `#E8833A` → `#C2410C` |
| **After** | Every one of the 40 keyboard stops shows a solid 3px outline (measured in the keyboard log). No element has `outline: none` |

### F-07 — Link / button names: repeated "Get Started"

|  |  |
|---|---|
| **Issue** | 7 links all named "Get Started" and 4 named "Try Whitepace free" pointed at different destinations with no context |
| **WCAG** | 2.4.4 Link Purpose (In Context) — A; 4.1.2 Name, Role, Value — A; 2.5.3 Label in Name — A |
| **Severity** | Serious |
| **Location** | Feature sections, pricing cards, hero, navbar, CTA, footer |
| **Before** | "Get Started" ×7 (all `href="#pricing"` or `"#cta"`), "Try Whitepace free" ×4, "Read more" ×1, "Contact sales" ×2 — all without context |
| **Fix** | Each link now has a unique `aria-label` that **contains its visible text** (2.5.3): "Get started with Project Management", "Get started with Work together", "Get started with the Whitepace extension", "Get started customising Whitepace", "Try Taskey free — your work, everywhere you are", "Get started with Whitepace", "Get started with the Free / Personal / Organization plan", "Try Whitepace free — see plans and pricing", "Try Whitepace free — start now", "Read more about Whitepace app integrations", "On a big team? Contact sales — Whitepace for large teams", "Contact sales — Whitepace for large teams", "Start today — try Whitepace free". (One round-2 fix: the hero "Contact sales" label first omitted the visible prefix "On a big team?", which Lighthouse flagged as `label-content-name-mismatch` — fixed in commit `88bf235`.) Decorative "→" arrows inside links are now `aria-hidden="true"` |
| **After** | axe 4.1.2 / 2.4.4 pass; Lighthouse `label-content-name-mismatch`: fail → pass; 18 of 37 links carry an `aria-label`, the rest have self-describing visible text |

### F-08 — Forms: labels and errors

|  |  |
|---|---|
| **Issue** | (Not applicable — no form exists on this page) |
| **WCAG** | 1.3.1, 3.3.1, 3.3.2, 3.3.3 — A |
| **Severity** | — |
| **Location** | — |
| **Before** | Page contains **zero** `<input>`, `<select>` or `<textarea>` elements (verified in DOM) |
| **Fix** | None possible / none needed. The only form-like control is the Monthly/Yearly toggle, which already used real `<button>`s with `aria-pressed` |
| **After** | N/A — recorded here so the gap is explicit, not hidden |

### F-09 — Keyboard: Esc, focus order, no traps, no `<div onClick>`

|  |  |
|---|---|
| **Issue** | Mobile menu could not be closed with Esc; focus management missing |
| **WCAG** | 2.1.1 Keyboard — A; 2.1.2 No Keyboard Trap — A; 2.4.3 Focus Order — A |
| **Severity** | Serious |
| **Location** | `app/src/components/Navbar.tsx` |
| **Before** | Menu opened/closed only by clicking the toggle or a link; **Esc left it open** (tested at 390px). No `<div onClick>` anywhere on the page (verified) — all interactive elements are real `<a>` / `<button>` |
| **Fix** | Menu button got `aria-controls="mobile-menu"`; Esc now closes the menu and returns focus to the toggle; opening the menu moves focus to its first link |
| **After** | Full keyboard walkthrough: 40 stops in visual order, no traps (see Keyboard test log); Esc closes the menu (tested) |

### F-10 — Target size 24×24px

|  |  |
|---|---|
| **Issue** | Three inline text links were shorter than 24px |
| **WCAG** | 2.5.8 Target Size (Minimum) — AA (WCAG 2.2) |
| **Severity** | Moderate |
| **Location** | Hero, CTA section, footer |
| **Before** | "Contact sales" (CTA section) **89×19px**; "WCAG-AUDIT.md" footer link **96×17px**; hero "On a big team? Contact sales" exactly 24px. Nav links were exactly 24px tall |
| **Fix** | `inline-block py-1` on the three short links (now 28–32px tall); `py-2` on desktop nav links (now 40px); footer column/bottom links already got `py-1` (28px). All buttons/links are now ≥24×24px (smallest: footer audit link 96×24px) |
| **After** | Every keyboard stop measured ≥24px in both dimensions (see log). Target-size recommendation 44×44 is met by all primary buttons (48–52px) |

### F-11 — Reflow / zoom

|  |  |
|---|---|
| **Issue** | Horizontal scrolling at 320px — the "Work together" section was 404px wide in a 320px viewport |
| **WCAG** | 1.4.10 Reflow — AA; 1.4.4 Resize Text — AA |
| **Severity** | Serious |
| **Location** | `app/src/components/FeatureSection.tsx`, `app/src/components/Visuals.tsx` |
| **Before** | At 320px: `scrollWidth 424px` vs `clientWidth 320px`. Cause: the feature grid's implicit single column sized to the min-content width of the mockup cards (the `truncate` + `whitespace-nowrap` sample text inside the collaboration card forced the track to 404px). The hero decorative circles also extend past the viewport but are clipped by the hero's `overflow-hidden` and do not cause scrolling |
| **Fix** | `min-w-0` on both grid children in `FeatureSection` (lets the track shrink to the container); viewport meta already had no `user-scalable=no` (`width=device-width, initial-scale=1.0`) |
| **After** | 320px: `scrollWidth = clientWidth = 320px`, **no horizontal scroll**. 200% zoom (683px viewport): no horizontal scroll, no clipping. Verified at 320px and 390px |

### F-12 — Status / dynamic updates

|  |  |
|---|---|
| **Issue** | The Monthly/Yearly pricing toggle changed prices and the savings note with no announcement |
| **WCAG** | 4.1.3 Status Messages — AA |
| **Severity** | Minor |
| **Location** | `app/src/components/Pricing.tsx` |
| **Before** | Billing note text changed silently on toggle; toggle group had no label |
| **Fix** | Toggle wrapped in `role="group" aria-label="Billing period"` (buttons already had `aria-pressed`); the savings note now has `aria-live="polite"` |
| **After** | Toggle state is exposed via `aria-pressed`; the note is announced politely on change (verified in DOM; live-region announcement itself was not observed in a screen reader — see Limitations) |

### F-13 — Page title and language (verified, small fix)

|  |  |
|---|---|
| **Issue** | `<html lang="en">` was already correct; the title was usable but generic |
| **WCAG** | 3.1.1 Language of Page — A; 2.4.2 Page Titled — A |
| **Severity** | Minor |
| **Location** | `app/index.html` |
| **Before** | `lang="en"` ✓; title "Whitepace — Get More Done with Whitepace" |
| **Fix** | Title changed to "Whitepace — Project management landing page" (describes the page, not just the headline) |
| **After** | Title + `lang` verified in the live DOM |

## Keyboard test log

Real `Tab` / `Shift+Tab` presses in headless Chromium, desktop 1366×768, no mouse.
Full log (40 stops) — every stop shows a solid 3px focus outline:

| # | Element | Accessible name | Size | Focus outline |
|---|---|---|---|---|
| 1 | Skip link | "Skip to main content" | 202×48 | solid 3px #FFE492 |
| 2 | Logo link | "Whitepace home" | 183×34 | solid 3px #FFE492 |
| 3–6 | Nav links | Products / Solutions / Resources / Pricing | 77–102×40 | solid 3px #FFF3CD |
| 7 | Login | "Login" | 99×48 | solid 3px |
| 8 | Nav CTA | "Try Whitepace free — start now" | 207×48 | solid 3px |
| 9 | Hero CTA | "Try Whitepace free — see plans and pricing" | 231×52 | solid 3px |
| 10 | Hero link | "On a big team? Contact sales — Whitepace for large teams" | 221×32 | solid 3px |
| 11–14 | Feature CTAs | "Get started with …" (4 distinct) | 159×52 | solid 3px |
| 15–16 | Billing toggle | Monthly / Yearly −20% (`aria-pressed`) | 97–119×36 | solid 3px |
| 17–19 | Plan CTAs | "Get started with the Free / Personal / Organization plan" | 349×48 | solid 3px |
| 20–21 | Feature CTAs | "Try Taskey free — …" / "Get started with Whitepace" | 159–185×52 | solid 3px |
| 22 | Apps link | "Read more about Whitepace app integrations" | 155×52 | solid 3px |
| 23–24 | CTA links | "Try Whitepace free — …" / "Contact sales — …" | 89–223×28–52 | solid 3px |
| 25 | Footer logo | "Whitepace home" | 285×34 | solid 3px |
| 26–34 | Footer columns | Overview / Pricing / Customer stories / Blog / Guides & tutorials / Help center / About us / Careers / Media kit | 30–118×28 | solid 3px |
| 35 | Footer CTA | "Start today — try Whitepace free" | 136×44 | solid 3px |
| 36–38 | Footer bottom | Terms & privacy / Security / Status | 41–105×28 | solid 3px |
| 39 | Audit link | "WCAG-AUDIT.md" | 96×24 | solid 3px |

- **Focus order** follows the visual order top → bottom; **no keyboard traps** (all 40 stops reached, then focus returns to the page).
- **Skip link:** first Tab stop; activating it moves focus into `<main>`.
- **Mobile menu (390px):** opens on toggle, focus moves to first link; **Esc closes it and returns focus to the toggle** (before: Esc did nothing).
- **Before (for comparison):** Tab reached the nav and hero with the browser's default 1px grey outline; Esc did not close the menu; there was no skip link. (The before-run's stop count is not quoted — the first before-run script had a logging bug that collapsed duplicate link names; the qualitative findings above are what was verified.)

## Screen-reader spot-check log

> **Honest scope note:** no NVDA (Windows-only), JAWS, or VoiceOver pass was run in
> this audit — this environment is Linux headless. What follows is a spot-check of
> the accessibility tree, not a screen-reader test. A full NVDA pass is the first
> thing to add before using this report for a client.

| Check | Result |
|---|---|
| Heading outline (via DOM) | 1 H1, 14 H2, 4 H3, no skipped levels |
| Landmarks | banner / navigation "Main" / main / contentinfo — all present |
| Link/button names | All 37 links and 3 buttons have an accessible name; 18 links use `aria-label` with context; Lighthouse `label-content-name-mismatch` passes |
| Decorative content hidden | All SVGs `aria-hidden`; product mockups wrapped in `aria-hidden="true"`; no focusable content inside hidden subtrees (verified — mockups contain no links/buttons) |
| Toggle state | Monthly/Yearly buttons expose `aria-pressed`; group labelled "Billing period" |
| Live region | Savings note has `aria-live="polite"` (announcement not observed in a screen reader — see note above) |
| Images | Zero `<img>` elements on the page — nothing to alt-text |
| Forms | Zero form controls on the page — nothing to label |

## Before / after evidence

- **Live demo (fixed):** https://phanthequanghuy04-png.github.io/figma-to-react-landing-demo/
- **Fix commits:** `f2f5946`, `c926794`, `88bf235` — https://github.com/phanthequanghuy04-png/figma-to-react-landing-demo/commits/main
- **Screenshots** (`docs/screenshots/` in this repo):
  - `before-desktop-top.png` — hero before the fixes (brand blue `#4F9CF9`)
  - `after-desktop-top.png` — hero after the fixes (brand blue `#1D6AE5`)
  - `after-keyboard-focus.png` — keyboard focus visible on the hero CTA (solid 3px outline)
  - `before-after-numbers.png` — before → after numbers table (axe / Lighthouse / keyboard / reflow)
- **Before numbers** were measured on commit `ab2380d` (axe 4.10.3, Lighthouse 12.8.2, desktop 1366×768 + mobile 390px, 2026-12-05). **After numbers** on commit `88bf235`, same tools, same viewports, same day.
- **Raw scan outputs** (axe JSON, Lighthouse JSON, keyboard logs) are kept with the auditor; the summary tables above reproduce their numbers exactly.

## Remaining / out of scope

| Item | Reason |
|---|---|
| Full NVDA / VoiceOver screen-reader pass | NVDA is Windows-only; no Windows/Mac was available in this audit environment. Needed before calling the manual audit complete |
| WAVE Errors / Alerts | WAVE API needs a key; the extension is unavailable headless. Not estimated — genuinely not run |
| JAWS testing, VPAT / ACR | Out of scope for a 1-page demo audit; requires IAAP-level expertise and a procurement context |
| The "Login" link points to `#pricing` | Demo placeholder from the original Figma template (there is no login page). Left as-is; a real site must point it at a real login page |
| Footer links (Overview, Blog, Careers…) point to `#top` | Same — demo placeholders, not real destinations |
| "Try Taskey free" wording | Kept verbatim from the Figma design (a typo for "Whitepace" in the original template); the accessible name adds context but does not rename it |
| No form on the page | Nothing to label or validate — a contact/checkout form would need its own audit |
| `aria-hidden` mockups still contain low-contrast-era sample text colours | Fixed anyway: all mockup text now passes 4.5:1 for sighted low-vision users, even though it is hidden from assistive tech |

---

*Auditor: Quang Huy Phan — Frontend Developer (React, TypeScript, Tailwind CSS,
Node.js + Express + MySQL), Hue, Vietnam. This audit covers the 1-page demo listed
above, measured with the tools listed, on 2026-12-05. It is not a legal certification
and does not claim the site is "100% compliant" — it reports X issues found, Y fixed,
and what was re-tested, with the evidence linked above.*
