import { useState, type FormEvent } from 'react'
import Reveal from './Reveal'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Final CTA (v2): an email form with real validation. An invalid address
 * shows a red error with aria-invalid + aria-describedby; a valid one
 * shows a simulated "Check your inbox" success message. Nothing is
 * actually sent anywhere — this is a demo form.
 */
export default function Cta() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const value = email.trim()
    if (!value) {
      setError('Enter your email address.')
      return
    }
    if (!EMAIL_RE.test(value)) {
      setError('Enter a valid email address, like you@example.com.')
      return
    }
    setError(null)
    setSubmittedEmail(value)
  }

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
        {submittedEmail ? (
          <div
            role="status"
            className="mx-auto mt-9 max-w-[560px] rounded-xl bg-white/10 px-6 py-5 text-left ring-1 ring-white/20"
          >
            <p className="text-lg font-semibold text-white">Check your inbox</p>
            <p className="mt-1 text-sm leading-relaxed text-white/85">
              We sent a confirmation link to{' '}
              <span className="font-medium text-white">{submittedEmail}</span> —
              click it to start your free trial.
            </p>
            <p className="mt-2 text-xs text-white/60">
              Demo only — no email is actually sent anywhere.
            </p>
          </div>
        ) : (
          <Reveal className="mx-auto mt-9 max-w-[520px]">
            <form onSubmit={onSubmit} noValidate>
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="cta-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="cta-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (error) setError(null)
                  }}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? 'cta-email-error' : 'cta-email-hint'}
                  className={`w-full flex-1 rounded-lg bg-white px-4 py-3.5 text-base text-ink placeholder:text-slate-500 ${
                    error ? 'border-2 border-red-400' : 'border-2 border-transparent'
                  }`}
                />
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-7 py-3.5 text-base font-medium whitespace-nowrap text-white transition hover:bg-[#1859b8]"
                >
                  Get started
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                </button>
              </div>
              {error ? (
                <p id="cta-email-error" role="alert" className="mt-3 text-left text-sm font-medium text-red-300">
                  {error}
                </p>
              ) : (
                <p id="cta-email-hint" className="mt-3 text-left text-sm text-white/70">
                  Free 14-day trial — no credit card required.
                </p>
              )}
            </form>
          </Reveal>
        )}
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
