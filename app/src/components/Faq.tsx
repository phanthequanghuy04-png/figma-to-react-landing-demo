import { lazy, Suspense, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { faqs } from '../data/content'
import Reveal from './Reveal'

/**
 * FAQ accordion — a v2 addition (not in the original Figma file).
 * One question open at a time, smooth height/opacity open/close via
 * lazy-loaded Motion (Framer Motion) so the exit animation can play and
 * the animation code stays out of the main bundle (spec §8.2).
 *
 * Keyboard: buttons are natively operable with Enter/Space; ArrowUp /
 * ArrowDown move between questions, Home/End jump to the first/last.
 * Every button has aria-expanded + aria-controls pointing at its panel.
 */
const FaqAnswer = lazy(() =>
  import('motion/react').then((m) => ({
    default: function FaqAnswerInner({
      open,
      reduced,
      children,
    }: {
      open: boolean
      reduced: boolean
      children: ReactNode
    }) {
      if (reduced) return open ? <>{children}</> : null
      return (
        <m.AnimatePresence initial={false}>
          {open ? (
            <m.motion.div
              key="answer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              {children}
            </m.motion.div>
          ) : null}
        </m.AnimatePresence>
      )
    },
  })),
)

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next: number | null = null
    if (e.key === 'ArrowDown') next = (i + 1) % faqs.length
    else if (e.key === 'ArrowUp') next = (i - 1 + faqs.length) % faqs.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = faqs.length - 1
    if (next !== null) {
      e.preventDefault()
      buttonRefs.current[next]?.focus()
    }
  }

  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
        <h2
          id="faq-heading"
          className="mx-auto max-w-[720px] text-center text-[32px] font-bold leading-[1.15] tracking-tight text-ink sm:text-[44px] lg:text-[52px]"
        >
          Frequently asked questions
        </h2>
        <p className="mx-auto mt-5 max-w-[560px] text-center text-base leading-relaxed text-muted sm:text-lg">
          Everything you need to know about Whitepace. Can&apos;t find the
          answer you&apos;re looking for? Contact support.
        </p>
        <Reveal className="mx-auto mt-12 max-w-[800px]">
          <div>
            {faqs.map((item, i) => {
              const open = openIndex === i
              return (
                <div key={item.question} className="border-b border-slate-200 first:border-t">
                  <h3>
                    <button
                      ref={(el) => {
                        buttonRefs.current[i] = el
                      }}
                      type="button"
                      id={`faq-button-${i}`}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpenIndex(open ? null : i)}
                      onKeyDown={(e) => onKeyDown(e, i)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-ink transition hover:text-brand sm:text-lg"
                    >
                      {item.question}
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        className={`shrink-0 text-brand transition-transform duration-300 ${
                          open ? 'rotate-180' : ''
                        }`}
                      >
                        <path
                          d="M6 9l6 6 6-6"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                  >
                    <Suspense
                      fallback={
                        open ? (
                          <p className="pb-6 text-base leading-relaxed text-muted">
                            {item.answer}
                          </p>
                        ) : null
                      }
                    >
                      <FaqAnswer open={open} reduced={reducedMotion}>
                        <p className="pb-6 text-base leading-relaxed text-muted">
                          {item.answer}
                        </p>
                      </FaqAnswer>
                    </Suspense>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
