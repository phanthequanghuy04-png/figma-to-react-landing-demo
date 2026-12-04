import DashboardMockup from './DashboardMockup'
import Swash from './Swash'

export default function Hero() {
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
            Get More Done with{' '}
            <span className="relative inline-block whitespace-nowrap">
              whitepace
              <Swash />
            </span>
          </h1>
          <p className="mt-6 max-w-[540px] text-base leading-relaxed text-white/85 sm:text-lg">
            Project management software that enables your teams to collaborate,
            plan, analyse and manage everyday tasks.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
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
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="text-mist">✓</span> Free 14-day trial
            </span>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="text-mist">✓</span> No credit card required
            </span>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="text-mist">✓</span> Cancel anytime
            </span>
          </div>
        </div>
        {/* Decorative product mockup: sample UI, hidden from assistive tech
            (WCAG 1.1.1). The hero heading + copy carry the meaning. */}
        <div aria-hidden="true">
          <DashboardMockup />
        </div>
      </div>
    </section>
  )
}
