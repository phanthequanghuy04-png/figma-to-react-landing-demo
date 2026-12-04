/**
 * "Work with Your Favorite Apps" — dark section with an apps collage
 * built from CSS tiles (no external images).
 * Tile letter colours were darkened for WCAG 2.2 AA (1.4.3): white initials
 * on #34A853 / #FF4A00 / #F06A6A were 3.06 / 3.37 / 3.01:1; the replacements
 * below are 5.40 / 5.18 / 6.47:1.
 */
const apps = [
  { name: 'Slack', bg: '#4A154B', letter: 'S' },
  { name: 'Google Drive', bg: '#1E7A34', letter: 'G' },
  { name: 'Dropbox', bg: '#0061FF', letter: 'D' },
  { name: 'Zapier', bg: '#C2410C', letter: 'Z' },
  { name: 'Figma', bg: '#1E1E1E', letter: 'F' },
  { name: 'Notion', bg: '#111111', letter: 'N' },
  { name: 'Trello', bg: '#0079BF', letter: 'T' },
  { name: 'Asana', bg: '#B91C1C', letter: 'A' },
]

export default function Apps() {
  return (
    <section className="bg-navy">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-tight text-white sm:text-[44px] lg:text-[52px]">
            Work with Your Favorite Apps Using whitepace
          </h2>
          <p className="mt-5 max-w-[540px] text-base leading-relaxed text-white/85 sm:text-lg">
            Whitepace teams up with your favorite software. Integrate with over
            1000+ apps with Zapier to have all the tools you need for your
            project success.
          </p>
          <a
            href="#cta"
            aria-label="Read more about Whitepace app integrations"
            className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-base font-medium text-white transition hover:bg-[#1859b8]"
          >
            Read more
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
        </div>
        {/* Real list semantics for the app collage (WCAG 1.3.1); the app
            names are content, not decoration. */}
        <ul className="grid grid-cols-4 gap-3 sm:gap-4">
          {apps.map((app) => (
            <li
              key={app.name}
              className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-2xl bg-white/10 ring-1 ring-white/10 transition hover:bg-white/20"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold text-white sm:h-12 sm:w-12 sm:text-xl"
                style={{ backgroundColor: app.bg }}
              >
                {app.letter}
              </span>
              <span className="hidden text-[11px] font-medium text-white/80 sm:block">{app.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
