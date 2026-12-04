import type { ReactNode } from 'react'
import Swash from './Swash'

type FeatureSectionProps = {
  id?: string
  eyebrow?: string
  title: ReactNode
  underlineWord?: string
  copy: string
  cta?: string
  ctaHref?: string
  visual: ReactNode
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
  ctaHref = '#pricing',
  visual,
  flip = false,
  dark = false,
}: FeatureSectionProps) {
  return (
    <section id={id} className={dark ? 'bg-navy' : 'bg-white'}>
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className={flip ? 'lg:order-2' : ''}>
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
          <a
            href={ctaHref}
            className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-base font-medium text-white transition hover:bg-[#3d8bf0]"
          >
            {cta}
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
        </div>
        <div className={flip ? 'lg:order-1' : ''}>{visual}</div>
      </div>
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
