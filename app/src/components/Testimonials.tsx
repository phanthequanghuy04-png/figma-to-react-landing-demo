const testimonials = [
  {
    quote:
      'Whitepace is designed as a collection tool for business that is a full project management solution.',
    name: 'Oberon Shaw, MCH',
    role: 'Head of Talent Acquisition, North America',
    initials: 'OS',
    color: '#1D6AE5',
    featured: false,
    ink: '#FFFFFF',
  },
  {
    quote:
      'Whitepace is designed as a collection tool for business that is a full project management solution and more.',
    name: 'Oberon Shaw, MCH',
    role: 'Head of skills Acquisition, North America',
    initials: 'OS',
    color: '#FFE492',
    featured: true,
    ink: '#043873',
  },
  {
    quote:
      'Whitepace is designed as a collection tool for business that is a full project management solution.',
    name: 'Oberon Shaw, MCH',
    role: 'Head of Knowledge Acquisition, North America',
    initials: 'OS',
    color: '#A7CEFC',
    featured: false,
    ink: '#043873',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
        <h2 className="mx-auto max-w-[720px] text-center text-[32px] font-bold leading-[1.15] tracking-tight text-ink sm:text-[44px] lg:text-[52px]">
          What Our Clients Says
        </h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((t) => (
            <figure
              key={t.role}
              className={`flex flex-col rounded-2xl p-7 ring-1 sm:p-8 ${
                t.featured
                  ? 'bg-navy text-white shadow-[0_24px_60px_-16px_rgba(3,43,90,0.5)] ring-navy'
                  : 'bg-white text-ink ring-slate-200'
              }`}
            >
              <svg width="42" height="32" viewBox="0 0 42 32" fill="none" aria-hidden="true">
                <path
                  d="M0 32V19.2C0 8.5 6.9 1.5 17.4 0l1.8 3.4C12.6 5 8.9 8.9 8.4 14H18v18H0Zm24 0V19.2C24 8.5 30.9 1.5 41.4 0l1.8 3.4C36.6 5 32.9 8.9 32.4 14H42v18H24Z"
                  fill={t.featured ? '#FFE492' : '#1D6AE5'}
                  transform="scale(0.9)"
                />
              </svg>
              <blockquote
                className={`mt-5 flex-1 text-base leading-relaxed sm:text-lg ${
                  t.featured ? 'text-white/90' : 'text-ink'
                }`}
              >
                {t.quote}
              </blockquote>
              <figcaption
                className={`mt-7 flex items-center gap-4 border-t pt-6 ${
                  t.featured ? 'border-white/15' : 'border-slate-100'
                }`}
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                  style={{ backgroundColor: t.color, color: t.ink ?? '#043873' }}
                >
                  {t.initials}
                </span>
                <span>
                  <span className={`block text-sm font-bold sm:text-base ${t.featured ? 'text-white' : 'text-ink'}`}>
                    {t.name}
                  </span>
                  <span className={`mt-0.5 block text-xs sm:text-sm ${t.featured ? 'text-white/70' : 'text-muted'}`}>
                    {t.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 flex justify-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-brand" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        </div>
      </div>
    </section>
  )
}
