import { useEffect, useRef, useState } from 'react'
import Logo from './Logo'

const links = [
  { label: 'Products', href: '#features' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Resources', href: '#testimonials' },
  { label: 'Pricing', href: '#pricing' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  // Esc closes the mobile menu and returns focus to the toggle (WCAG 2.1.2,
  // 2.4.3). When the menu opens, move focus to its first link.
  useEffect(() => {
    if (!open) return
    menuRef.current?.querySelector('a')?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open ])

  return (
    <header className="sticky top-0 z-50 bg-navy">
      <nav aria-label="Main" className="mx-auto flex h-[92px] max-w-[1440px] items-center justify-between px-5 lg:px-8">
        <Logo />
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="flex items-center gap-1.5 rounded-lg px-1 py-2 text-base font-medium text-white transition hover:text-mist"
              >
                {link.label}
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                  <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="#pricing"
            className="rounded-lg bg-sun px-7 py-3 text-base font-medium text-navy transition hover:bg-[#ffdf7a]"
          >
            Login
          </a>
          <a
            href="#cta"
            aria-label="Try Whitepace free — start now"
            className="group flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-base font-medium text-white transition hover:bg-[#1859b8]"
          >
            Try Whitepace free
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
        </div>
        <button
          ref={menuButtonRef}
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-lg text-white lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="20" viewBox="0 0 26 20" fill="none" aria-hidden="true">
            <path d="M1 1h24M1 10h24M1 19h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </nav>
      {open && (
        <div ref={menuRef} id="mobile-menu" className="border-t border-white/10 px-5 pb-6 pt-3 lg:hidden">
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-white hover:bg-white/10"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3">
            <a
              href="#pricing"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-sun px-5 py-3 text-center text-base font-medium text-navy"
            >
              Login
            </a>
            <a
              href="#cta"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-brand px-5 py-3 text-center text-base font-medium text-white"
            >
              Try Whitepace free →
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
