import Reveal from './Reveal'

/**
 * Sponsor wordmarks drawn as inline SVG/text (no external logo assets).
 * Simplified brand marks, labelled with the company name.
 *
 * v2: each logo is a `role="img"` with an `aria-label` (an `aria-label`
 * on a plain <span> is ignored by screen readers — WCAG 1.3.1), and the
 * logos sit at 60% opacity until hovered (spec §7.1).
 */
const sponsors = [
  {
    name: 'Apple',
    mark: (
      <>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16.36 11.06c.03 3.1 2.72 4.13 2.75 4.14-.02.08-.43 1.47-1.42 2.92-.86 1.25-1.75 2.5-3.15 2.52-1.38.03-1.82-.82-3.4-.82-1.58 0-2.07.8-3.38.85-1.36.05-2.4-1.36-3.27-2.61C2.72 15.5 1.6 11.9 2.65 9.6c.74-1.6 2.46-2.63 3.94-2.63 1.26 0 2.05.8 3.09.8 1 0 1.61-.8 3.05-.8 1.09 0 2.24.59 3.06 1.61-2.69 1.47-2.25 5.28.57 6.48zM13.4 4.1c.72-.87 1.2-2.08 1.07-3.28-1.03.04-2.28.69-3.02 1.56-.66.77-1.24 2-1.08 3.18 1.14.09 2.3-.58 3.03-1.46z" />
        </svg>
        <span className="text-2xl font-semibold tracking-tight">Apple</span>
      </>
    ),
    className: 'gap-2',
  },
  {
    name: 'Microsoft',
    mark: (
      <>
        <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
          <rect width="12" height="12" fill="#F35325" />
          <rect x="14" width="12" height="12" fill="#81BC06" />
          <rect y="14" width="12" height="12" fill="#05A6F0" />
          <rect x="14" y="14" width="12" height="12" fill="#FFBA08" />
        </svg>
        <span className="text-2xl font-medium tracking-tight">Microsoft</span>
      </>
    ),
    className: 'gap-2.5',
  },
  {
    name: 'Slack',
    mark: (
      <>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M8 3.5a2.3 2.3 0 1 0 0 4.6H8V3.5Zm0 4.6H3.5a2.3 2.3 0 1 0 0 4.6H8V8.1Zm0 4.6v4.6a2.3 2.3 0 1 0 4.6 0v-4.6H8Z" fill="#E01E5A" />
          <path d="M24.5 8a2.3 2.3 0 1 0-4.6 0v.1h4.6V8Zm-4.6 0v4.6a2.3 2.3 0 1 0 4.6 0V8h-4.6Zm-4.6 0H10.7a2.3 2.3 0 1 0 0 4.6h4.6V8Z" fill="#36C5F0" />
          <path d="M20 24.5a2.3 2.3 0 1 0 0-4.6h-.1v4.6H20Zm0-4.6v-4.6a2.3 2.3 0 1 0-4.6 0v4.6H20Zm0-4.6h4.6a2.3 2.3 0 1 0 0-4.6H20v4.6Z" fill="#2EB67D" />
          <path d="M3.5 20a2.3 2.3 0 1 0 4.6 0v-.1H3.5V20Zm4.6 0v-4.6a2.3 2.3 0 1 0-4.6 0V20h4.6Zm4.6 0h4.6a2.3 2.3 0 1 0 0-4.6h-4.6V20Z" fill="#ECB22E" />
        </svg>
        <span className="text-2xl font-bold tracking-tight">Slack</span>
      </>
    ),
    className: 'gap-2.5',
  },
  {
    name: 'Google',
    mark: (
      <>
        <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M24.5 13.2c0-.9-.08-1.54-.26-2.2H13v4.05h6.6c-.13 1.08-.84 2.7-2.42 3.79l3.72 2.88c2.24-2.06 3.6-5.1 3.6-8.52z"
          />
          <path
            fill="#34A853"
            d="M13 25c3.24 0 5.96-1.07 7.94-2.9l-3.72-2.88c-.99.68-2.3 1.15-4.22 1.15-3.22 0-5.96-2.17-6.94-5.1L1.2 18.24C3.2 22.2 7.7 25 13 25z"
          />
          <path
            fill="#FBBC05"
            d="M6.06 15.27a7.6 7.6 0 0 1 0-4.54L1.2 6.76a12 12 0 0 0 0 11.48l4.86-2.97z"
          />
          <path
            fill="#EA4335"
            d="M13 5.63c1.77 0 2.95.76 3.63 1.4l3.27-3.19C18.96 2.07 16.24 1 13 1 7.7 1 3.2 3.8 1.2 7.76l4.86 3.77c.98-2.93 3.72-5.1 6.94-5.1z"
          />
        </svg>
        <span className="text-2xl font-medium tracking-tight">Google</span>
      </>
    ),
    className: 'gap-2.5',
  },
]

export default function Sponsors() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:py-20 lg:px-8">
        <h2 className="text-center text-[32px] font-bold leading-[1.15] tracking-tight text-ink sm:text-[44px] lg:text-[52px]">
          Our sponsors
        </h2>
        <Reveal className="mt-12">
          {/* v2: 2 rows of 2 at md (768px) — the tablet layout from spec
              §7.4 — then back to one centred row at lg. */}
          <div className="flex flex-wrap items-center justify-center gap-x-14 gap-y-8 sm:gap-x-20 md:grid md:grid-cols-2 md:justify-items-center md:gap-y-10 lg:flex lg:flex-wrap lg:gap-x-20">
            {sponsors.map((sponsor) => (
              <span
                key={sponsor.name}
                role="img"
                aria-label={sponsor.name}
                className={`flex items-center text-slate-700 opacity-60 transition-opacity duration-300 hover:opacity-100 ${sponsor.className}`}
              >
                {sponsor.mark}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
