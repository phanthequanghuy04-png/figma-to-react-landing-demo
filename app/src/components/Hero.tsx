import { useEffect, useState } from 'react'
import DashboardMockup from './DashboardMockup'
import Swash from './Swash'

/**
 * Hero entrance: each block fades + slides up in turn (headline lines,
 * subheadline, CTAs, trust row), the dashboard mockup slides in from the
 * right with a slight scale, and the "Free 14-day trial" badge appears
 * last. Only transform + opacity are animated; the global
 * prefers-reduced-motion rule in index.css collapses every transition to
 * ~0ms, so the hero appears instantly for users who asked for less motion.
 */
export default function Hero() {
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  const rise = () =>
    `transition-all duration-700 ease-out ${
      entered ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
    }`
  const delayStyle = (delay: number) => ({ transitionDelay: `${delay}ms` })

  return (
    <section id="top" className="relative overflow-hidden bg-navy">
      {/* Decorative swirl, like the Figma hero background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full border-[28px] border-white/[0.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-[380px] w-[380px] rounded-full border-[24px] border-white/[0.04]"
      />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <h1 className="text-[40px] font-bold leading-[1.12] tracking-tight text-white sm:text-[56px] lg:text-[64px]">
            <span className={`block ${rise()}`} style={delayStyle(0)}>
              Get More Done with
            </span>
            <span className={`block ${rise()}`} style={delayStyle(120)}>
              <span className="relative inline-block whitespace-nowrap">
                whitepace
                <Swash />
              </span>
            </span>
          </h1>
          <p
            className={`mt-6 max-w-[540px] text-base leading-relaxed text-white/85 sm:text-lg ${rise()}`}
            style={delayStyle(240)}
          >
            Project management software that enables your teams to collaborate,
            plan, analyse and manage everyday tasks.
          </p>
          <div className={`mt-10 flex flex-wrap items-center gap-5 ${rise()}`} style={delayStyle(360)}>
            <a
              href="#pricing"
              aria-label="Try Whitepace free — see plans and pricing"
              className="group flex items-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-base font-medium text-white transition hover:bg-[#1859b8] sm:px-8"
            >
              Try Whitepace free
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href="#cta"
              aria-label="On a big team? Contact sales — Whitepace for large teams"
              className="inline-block py-1 text-base font-medium text-white/85 underline-offset-4 hover:underline"
            >
              On a big team? Contact sales
            </a>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/70">
            <span className={`flex items-center gap-2 ${rise()}`} style={delayStyle(480)}>
              <span aria-hidden="true" className="text-mist">✓</span> No credit card required
            </span>
            <span className={`flex items-center gap-2 ${rise()}`} style={delayStyle(560)}>
              <span aria-hidden="true" className="text-mist">✓</span> Cancel anytime
            </span>
            {/* Trust badge — appears last in the entrance sequence. */}
            <span className={`flex items-center gap-2 ${rise()}`} style={delayStyle(640)}>
              <span aria-hidden="true" className="text-mist">✓</span> Free 14-day trial
            </span>
          </div>
        </div>
        {/* Interactive product demo (no aria-hidden: the mini-app has real,
            keyboard-usable checkboxes — hiding it would break WCAG 1.3.1 /
            4.1.2). At md (768px) the hero stays 1 column but the mockup
            shrinks to a centred 600px and keeps its sidebar visible
            (sidebar shows from sm up) — the tablet layout from spec §7.4. */}
        <div
          className={`mx-auto w-full max-w-[600px] transition-all duration-700 ease-out md:mx-auto lg:mx-0 lg:max-w-none ${
            entered ? 'translate-x-0 scale-100 opacity-100' : 'translate-x-8 scale-[0.98] opacity-0'
          }`}
          style={delayStyle(200)}
        >
          <DashboardMockup />
        </div>
      </div>
    </section>
  )
}
