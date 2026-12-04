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
                    <a href="#top" className="text-sm text-white/75 transition hover:text-white">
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
              className="group mt-5 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-medium text-white transition hover:bg-[#3d8bf0]"
            >
              Start today
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/70 sm:flex-row">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>English</span>
            <a href="#top" className="hover:text-white">Terms &amp; privacy</a>
            <a href="#top" className="hover:text-white">Security</a>
            <a href="#top" className="hover:text-white">Status</a>
          </div>
          <p>© 2026 Whitepace LLC. Demo built from a Figma template.</p>
        </div>
      </div>
    </footer>
  )
}
