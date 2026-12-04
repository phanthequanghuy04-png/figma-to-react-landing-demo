export default function Cta() {
  return (
    <section id="cta" className="bg-navy">
      <div className="mx-auto max-w-[1440px] px-5 py-16 text-center sm:py-20 lg:px-8 lg:py-24">
        <h2 className="mx-auto max-w-[720px] text-[32px] font-bold leading-[1.15] tracking-tight text-white sm:text-[44px] lg:text-[52px]">
          Try Whitepace today
        </h2>
        <p className="mx-auto mt-5 max-w-[560px] text-base leading-relaxed text-white/85 sm:text-lg">
          Get started for free.
          <br />
          Add your whole team as your needs grow.
        </p>
        <a
          href="#pricing"
          aria-label="Try Whitepace free — see plans and pricing"
          className="group mt-9 inline-flex items-center gap-2 rounded-lg bg-brand px-7 py-3.5 text-base font-medium text-white transition hover:bg-[#1859b8]"
        >
          Try Whitepace free
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
        </a>
        <p className="mt-6 text-sm text-white/70">
          On a big team?{' '}
          <a
            href="#pricing"
            aria-label="Contact sales — Whitepace for large teams"
            className="inline-block py-1 font-medium text-white underline-offset-4 hover:underline"
          >
            Contact sales
          </a>
        </p>
      </div>
    </section>
  )
}
