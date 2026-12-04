import { useState } from 'react'

type Plan = {
  name: string
  monthly: number
  tagline: string
  features: string[]
  featured?: boolean
  cta: string
}

const plans: Plan[] = [
  {
    name: 'Free',
    monthly: 0,
    tagline: 'Capture ideas and find them quickly',
    features: [
      'Sync unlimited devices',
      '10 GB monthly uploads',
      '200 MB max. note size',
      'Customize home dashboard and access extra widgets',
      'Connect primary Google Calendar account',
      'Add due dates, reminders, and notifications to your tasks',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Personal',
    monthly: 11.99,
    tagline: 'Keep home and Family on track',
    features: [
      'Sync unlimited devices',
      '10 GB monthly uploads',
      '200 MB max. note size',
      'Customize home dashboard and access extra widgets',
      'Connect primary Google Calendar account',
      'Add due dates, reminders, and notifications to your tasks',
    ],
    featured: true,
    cta: 'Get Started',
  },
  {
    name: 'Organization',
    monthly: 49.99,
    tagline: 'Capture ideas and find them quickly',
    features: [
      'Sync unlimited devices',
      '10 GB monthly uploads',
      '200 MB max. note size',
      'Customize home dashboard and access extra widgets',
      'Connect primary Google Calendar account',
      'Add due dates, reminders, and notifications to your tasks',
    ],
    cta: 'Get Started',
  },
]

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

export default function Pricing() {
  const [yearly, setYearly] = useState(false)
  const price = (plan: Plan) => (yearly ? plan.monthly * 0.8 : plan.monthly)

  return (
    <section id="pricing" className="bg-white">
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
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-7 ring-1 sm:p-8 ${
                plan.featured
                  ? 'bg-navy text-white shadow-[0_24px_60px_-16px_rgba(3,43,90,0.5)] ring-navy lg:-translate-y-3'
                  : 'bg-white text-ink ring-slate-200'
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3.5 left-7 rounded-full bg-sun px-3 py-1 text-xs font-bold text-navy">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className={`mt-1.5 text-3xl font-bold sm:text-4xl ${plan.featured ? 'text-white' : 'text-ink'}`}>
                ${price(plan).toFixed(2)}
                <span className={`ml-1 text-sm font-medium ${plan.featured ? 'text-white/70' : 'text-muted'}`}>
                  / month
                </span>
              </p>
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
