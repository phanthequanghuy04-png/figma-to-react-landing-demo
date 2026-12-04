import type { ReactNode } from 'react'
import Reveal from './Reveal'
import Swash from './Swash'

type FeatureSectionProps = {
  id?: string
  eyebrow?: string
  title: ReactNode
  underlineWord?: string
  copy: string
  cta?: string
  /** Accessible name for the CTA link, so repeated "Get Started" links
      each describe their own section (WCAG 2.4.4 Link Purpose). */
  ctaLabel?: string
  ctaHref?: string
  visual: ReactNode
  /** Set for visuals that contain real interactive controls (buttons).
      Those must stay reachable for keyboard/screen-reader users, so the
      visual wrapper is NOT aria-hidden for them (v2). */
  interactiveVisual?: boolean
  flip?: boolean
  dark?: boolean
}

/**
 * Two-column split section used by the Whitepace feature blocks.
 * `underlineWord` renders the yellow swash under a word in the title.
 */
export default function FeatureSection({
  id,
  eyebrow,
  title,
  copy,
  cta = 'Get Started',
  ctaLabel,
  ctaHref = '#pricing',
  visual,
  interactiveVisual = false,
  flip = false,
  dark = false,
}: FeatureSectionProps) {
  return (
    <section id={id} className={dark ? 'bg-navy' : 'bg-white'}>
      {/* v2: scroll reveal — the whole block fades in and rises 12px when it
          enters the viewport (see `.reveal` in index.css, driven by the
          shared <Reveal> wrapper; respects prefers-reduced-motion). */}
      <Reveal>
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
          {/* min-w-0 on both grid children: without it the grid track grows to
              the min-content width of the mockup cards (nowrap text) and the
              page scrolls horizontally at 320px (WCAG 1.4.10 Reflow). */}
          <div className={flip ? 'min-w-0 lg:order-2' : 'min-w-0'}>
            {eyebrow && (
              <p className={`text-sm font-bold uppercase tracking-[0.18em] ${dark ? 'text-mist' : 'text-brand'}`}>
                {eyebrow}
              </p>
            )}
            <h2
              className={`mt-3 text-[32px] font-bold leading-[1.15] tracking-tight sm:text-[44px] lg:text-[52px] ${
                dark ? 'text-white' : 'text-ink'
              }`}
            >
              {title}
            </h2>
            <p className={`mt-5 max-w-[540px] text-base leading-relaxed sm:text-lg ${dark ? 'text-white/85' : 'text-muted'}`}>
              {copy}
            </p>
            {/* Focus ring comes from the global :focus-visible rule in
                index.css (3px #005fcc on light backgrounds, sun-yellow on
                navy) — never remove it. */}
            <a
              href={ctaHref}
              aria-label={ctaLabel ?? cta}
              className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-base font-medium text-white transition hover:bg-[#1859b8]"
            >
              {cta}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </div>
          {/* The visual is a decorative CSS illustration of the product UI;
              its sample text duplicates the section heading + copy, so hide it
              from assistive technology (WCAG 1.1.1 decorative) — EXCEPT when
              it contains real interactive controls (v2 theme picker / clip
              button), which must stay keyboard- and AT-reachable. */}
          <div
            aria-hidden={interactiveVisual ? undefined : true}
            className={flip ? 'min-w-0 lg:order-1' : 'min-w-0'}
          >
            {visual}
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export function Underlined({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <Swash />
    </span>
  )
}
