import Logo from './Logo'

const columns = [
  {
    title: 'Product',
    links: ['Overview', 'Pricing', 'Customer stories'],
  },
  {
    title: 'Resources',
    links: ['Blog', 'Guides & tutorials', 'Help center'],
  },
  {
    title: 'Company',
    links: ['About us', 'Careers', 'Media kit'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-14 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-[300px] text-sm leading-relaxed text-white/75">
              Whitepace was created for the new ways we live and work. We make
              beautiful work together.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-base font-bold">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    {/* py-1 makes each link at least 24px tall (WCAG 2.5.8 Target Size). */}
                    <a href="#top" className="inline-block py-1 text-sm text-white/75 transition hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="text-base font-bold">Try It Today</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              Get started for free. Add your whole team as your needs grow.
            </p>
            <a
              href="#cta"
              aria-label="Start today — try Whitepace free"
              className="group mt-5 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1859b8]"
            >
              Start today
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/70 sm:flex-row">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>English</span>
            <a href="#top" className="inline-block py-1 hover:text-white">Terms &amp; privacy</a>
            <a href="#top" className="inline-block py-1 hover:text-white">Security</a>
            <a href="#top" className="inline-block py-1 hover:text-white">Status</a>
            <a
              href="https://www.figma.com/community/file/1156860863353724933/whitepace-saas-landing-page"
              target="_blank"
              rel="noreferrer"
              className="inline-block py-1 hover:text-white"
            >
              Figma source
            </a>
            <a
              href="https://github.com/phanthequanghuy04-png/figma-to-react-landing-demo"
              target="_blank"
              rel="noreferrer"
              className="inline-block py-1 hover:text-white"
            >
              GitHub repo
            </a>
          </div>
          <p>© 2026 Whitepace LLC. Demo built from a Figma template.</p>
        </div>
        <p className="mt-6 text-center text-xs text-white/60">
          Accessibility demo — audited against WCAG 2.2 AA, see{' '}
          <a
            href="https://github.com/phanthequanghuy04-png/figma-to-react-landing-demo/blob/main/WCAG-AUDIT.md"
            className="inline-block py-1 underline underline-offset-2 hover:text-white"
          >
            WCAG-AUDIT.md
          </a>
        </p>
      </div>
    </footer>
  )
}
