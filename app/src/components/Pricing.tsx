import { useState } from 'react'
import { YEARLY_DISCOUNT, priceFor, pricingPlans } from '../data/content'
import type { PricingPlan } from '../data/content'
import { useCountUp } from '../hooks/useCountUp'
import { useReveal } from '../hooks/useReveal'

/** Organization pricing (v2 calculator): $49.99 covers the first 5 members,
    then $5 per extra member. */
const ORG_INCLUDED_MEMBERS = 5
const ORG_EXTRA_PER_MEMBER = 5

function orgMonthly(members: number): number {
  return 49.99 + Math.max(0, members - ORG_INCLUDED_MEMBERS) * ORG_EXTRA_PER_MEMBER
}

function Check({ dark }: { dark?: boolean }) {
  return (
    <span
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
        dark ? 'bg-sun text-navy' : 'bg-brand text-white'
      }`}
    >
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M2 6.5 4.8 9 10 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

/** Price with a count-up animation when it changes (Monthly/Yearly toggle
    or the team-size slider). `aria-live="polite"` announces the new price.
    The count-up only starts once the section has scrolled into view, and
    jumps straight to the final value under prefers-reduced-motion. */
function AnimatedPrice({
  target,
  started,
  featured,
}: {
  target: number
  started: boolean
  featured?: boolean
}) {
  const value = useCountUp(target, 700, started)
  return (
    <p
      aria-live="polite"
      className={`mt-1.5 text-3xl font-bold sm:text-4xl ${featured ? 'text-white' : 'text-ink'}`}
    >
      ${value.toFixed(2)}
      <span className={`ml-1 text-sm font-medium ${featured ? 'text-white/70' : 'text-muted'}`}>
        / month
      </span>
    </p>
  )
}

export default function Pricing() {
  const [yearly, setYearly] = useState(false)
  const [members, setMembers] = useState(5)
  const { ref, inView } = useReveal<HTMLElement>()

  const price = (plan: PricingPlan): number => {
    if (plan.name === 'Organization') {
      const monthly = orgMonthly(members)
      return yearly ? monthly * (1 - YEARLY_DISCOUNT) : monthly
    }
    return priceFor(plan, yearly)
  }

  return (
    <section id="pricing" ref={ref} className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-[720px] text-center">
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-tight text-ink sm:text-[44px] lg:text-[52px]">
            Choose Your Plan
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Whether you want to get organized, keep your personal life on track, or boost
            workplace productivity, Whitepace has the right plan for you.
          </p>
          {/* Monthly / Yearly toggle */}
          <div role="group" aria-label="Billing period" className="mt-8 inline-flex items-center rounded-full bg-slate-100 p-1.5">
            {(['Monthly', 'Yearly'] as const).map((label) => {
              const active = yearly === (label === 'Yearly')
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setYearly(label === 'Yearly')}
                  aria-pressed={active}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                    active ? 'bg-navy text-white shadow' : 'text-slate-600 hover:text-ink'
                  }`}
                >
                  {label}
                  {label === 'Yearly' && (
                    <span className={`ml-1.5 text-xs ${active ? 'text-sun' : 'text-navy'}`}>−20%</span>
                  )}
                </button>
              )
            })}
          </div>

          {/* Team-size calculator — v2 ADDITION, not in the original Figma
              file. It only changes the Organization price: $49.99 covers the
              first 5 members, then $5 per extra member. */}
          <div className="mx-auto mt-8 max-w-[520px] rounded-2xl bg-[#F7FAFF] p-5 text-left ring-1 ring-slate-100">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
              New in v2 — pricing calculator
            </p>
            <label htmlFor="team-size" className="mt-2 block text-sm font-bold text-ink">
              Team size: {members} {members === 1 ? 'member' : 'members'}
            </label>
            <input
              id="team-size"
              type="range"
              min={1}
              max={50}
              step={1}
              value={members}
              onChange={(e) => setMembers(Number(e.target.value))}
              aria-describedby="team-size-help"
              className="mt-3 w-full accent-[#1D6AE5]"
            />
            <div className="flex justify-between text-xs font-medium text-slate-500" aria-hidden="true">
              <span>1</span>
              <span>50</span>
            </div>
            <p id="team-size-help" className="mt-2 text-xs leading-relaxed text-muted">
              Organization is $49.99/month for your first 5 members, then $5 per extra member.
              Slide to see the Organization price update below.
            </p>
          </div>
        </div>

        {/* v2: 3 narrowed columns already at md (768px) instead of waiting
            for lg — the tablet layout from spec §7.4. Cards get tighter
            padding at md so the copy still fits. */}
        <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-4 lg:gap-8">
          {pricingPlans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-6 ring-1 transition-transform duration-300 sm:p-7 md:p-5 lg:p-8 ${
                plan.featured
                  ? 'bg-navy text-white shadow-[0_24px_60px_-16px_rgba(3,43,90,0.5)] ring-navy lg:-translate-y-3 hover:-translate-y-2 lg:hover:-translate-y-5'
                  : 'bg-white text-ink ring-slate-200'
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3.5 left-7 rounded-full bg-sun px-3 py-1 text-xs font-bold text-navy">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <AnimatedPrice target={price(plan)} started={inView} featured={plan.featured} />
              {plan.name === 'Organization' && (
                <p className={`mt-1 text-xs ${plan.featured ? 'text-white/70' : 'text-muted'}`}>
                  for {members} {members === 1 ? 'member' : 'members'}
                </p>
              )}
              <p className={`mt-2 text-sm ${plan.featured ? 'text-white/80' : 'text-muted'}`}>{plan.tagline}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <Check dark={plan.featured} />
                    <span className={plan.featured ? 'text-white/90' : 'text-ink'}>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                aria-label={`Get started with the ${plan.name} plan`}
                className={`mt-8 rounded-lg px-5 py-3 text-center text-base font-medium transition ${
                  plan.featured
                    ? 'bg-brand text-white hover:bg-[#1859b8]'
                    : 'bg-white text-navy ring-1 ring-navy/25 hover:bg-slate-50'
                }`}
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
        {/* Announced when the billing toggle changes (WCAG 4.1.3 Status Messages). */}
        <p aria-live="polite" className="mt-6 text-center text-sm text-muted">
          {yearly ? 'Yearly billing — you save 20% on every plan.' : 'Switch to yearly billing to save 20%.'}{' '}
          Prices in USD.
        </p>
      </div>
    </section>
  )
}
