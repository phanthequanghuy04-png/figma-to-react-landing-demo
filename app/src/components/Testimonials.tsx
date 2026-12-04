import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { testimonials, type Testimonial } from '../data/content'
import Reveal from './Reveal'

/**
 * Real testimonial carousel (v2): the 3 distinct people from content.ts —
 * Maya Chen, James Okafor, Sofia Ramirez — one slide at a time, with
 * clickable dots, prev/next buttons, and 6s autoplay that pauses on
 * hover/focus. The middle slide (James Okafor) keeps the navy card from
 * the original layout.
 *
 * Motion (Framer Motion) is lazy-loaded via React.lazy so the animation
 * code never touches the first paint (spec §8.2). The lazy wrapper stays
 * mounted and owns AnimatePresence, so the exit animation can play when
 * the active slide changes. With `prefers-reduced-motion` there is no
 * autoplay and no slide animation at all.
 */
const CarouselMotion = lazy(() =>
  import('motion/react').then((m) => ({
    default: function CarouselMotionInner({
      active,
      reduced,
      children,
    }: {
      active: number
      reduced: boolean
      children: ReactNode
    }) {
      if (reduced) return <>{children}</>
      return (
        <m.AnimatePresence mode="wait" initial={false}>
          <m.motion.div
            key={active}
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -32 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {children}
          </m.motion.div>
        </m.AnimatePresence>
      )
    },
  })),
)

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure
      className={`flex min-h-[300px] flex-col rounded-2xl p-7 ring-1 sm:p-8 ${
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
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold"
          style={{ backgroundColor: t.color, color: t.ink }}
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
  )
}

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  // Autoplay every 6s; the timer restarts after any manual navigation
  // (index in the dep list) and stops while hovered/focused.
  useEffect(() => {
    if (paused || reducedMotion) return
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % testimonials.length),
      6000,
    )
    return () => window.clearInterval(id)
  }, [paused, reducedMotion, index])

  const goTo = (i: number) =>
    setIndex(((i % testimonials.length) + testimonials.length) % testimonials.length)
  const active = testimonials[index]

  return (
    <section id="testimonials" className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
        <h2 className="mx-auto max-w-[720px] text-center text-[32px] font-bold leading-[1.15] tracking-tight text-ink sm:text-[44px] lg:text-[52px]">
          What Our Clients Say
        </h2>
        <Reveal className="mt-12">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="What our clients say"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div aria-live="polite" className="mx-auto max-w-[720px]">
              <Suspense fallback={<TestimonialCard t={active} />}>
                <CarouselMotion active={index} reduced={reducedMotion}>
                  <TestimonialCard t={active} />
                </CarouselMotion>
              </Suspense>
            </div>
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full text-lg text-ink ring-1 ring-slate-300 transition hover:bg-slate-100"
              >
                <span aria-hidden="true">←</span>
              </button>
              <div className="flex items-center gap-1">
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show testimonial ${i + 1} of ${testimonials.length}: ${t.name}`}
                    aria-current={i === index}
                    className="flex h-6 w-6 items-center justify-center rounded-full"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-2.5 rounded-full transition-all ${
                        i === index ? 'w-7 bg-brand' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full text-lg text-ink ring-1 ring-slate-300 transition hover:bg-slate-100"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
