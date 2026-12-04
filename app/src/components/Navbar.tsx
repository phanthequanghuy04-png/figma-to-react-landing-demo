import { useEffect, useRef, useState } from 'react'
import Logo from './Logo'

type DropdownItem = { label: string; href: string }

type NavEntry =
  | { label: string; href: string; dropdown?: undefined }
  | { label: string; href: string; dropdown: DropdownItem[] }

/**
 * Desktop nav links. The three dropdown parents keep their original
 * destinations as the first menu item, so no link target is lost.
 */
const links: NavEntry[] = [
  {
    label: 'Products',
    href: '#features',
    dropdown: [
      { label: 'Project Management', href: '#features' },
      { label: 'Customise it to your needs', href: '#solutions' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    label: 'Solutions',
    href: '#solutions',
    dropdown: [
      { label: 'Work together', href: '#features' },
      { label: 'Your work, everywhere you are', href: '#pricing' },
      { label: 'Try Whitepace today', href: '#cta' },
    ],
  },
  {
    label: 'Resources',
    href: '#testimonials',
    dropdown: [
      { label: 'What our clients say', href: '#testimonials' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Try Whitepace free', href: '#cta' },
    ],
  },
  { label: 'Pricing', href: '#pricing' },
]

/** Section each top-level link scroll-spies on. */
const spyTargets: Record<string, string> = {
  Products: 'features',
  Solutions: 'solutions',
  Resources: 'testimonials',
  Pricing: 'pricing',
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [menuEntered, setMenuEntered] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const dropdownButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const dropdownMenuRefs = useRef<Record<string, HTMLDivElement | null>>({})

  // Reading progress (2px brand bar) + blurred/shadowed header once scrolled.
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        const el = document.documentElement
        const max = el.scrollHeight - el.clientHeight
        setProgress(max > 0 ? el.scrollTop / max : 0)
        setScrolled(el.scrollTop > 8)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy: the section crossing the middle of the viewport wins.
  useEffect(() => {
    const ids = Object.values(spyTargets)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  // Close any open dropdown on outside click or Esc; Esc returns focus to
  // the dropdown's toggle button (WCAG 2.1.2, 2.4.3).
  useEffect(() => {
    if (!openDropdown) return
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      const menu = dropdownMenuRefs.current[openDropdown]
      const button = dropdownButtonRefs.current[openDropdown]
      if (menu?.contains(target) || button?.contains(target)) return
      setOpenDropdown(null)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpenDropdown(null)
        dropdownButtonRefs.current[openDropdown]?.focus()
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openDropdown])

  // Mobile menu: Esc closes + returns focus to the toggle (WCAG 2.1.2,
  // 2.4.3); Tab wraps inside the menu (simple focus trap). When the menu
  // opens, move focus to its first link.
  useEffect(() => {
    if (!open) return
    menuRef.current?.querySelector('a')?.focus()
    const frame = requestAnimationFrame(() => setMenuEntered(true))
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMenuEntered(false)
        setOpen(false)
        menuButtonRef.current?.focus()
        return
      }
      if (event.key !== 'Tab' || !menuRef.current) return
      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((el) => el.offsetParent !== null)
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open ])

  const closeMobileMenu = () => {
    setMenuEntered(false)
    setOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-300 ${
        scrolled ? 'bg-navy/95 shadow-[0_8px_30px_rgba(3,43,90,0.35)] backdrop-blur-md' : 'bg-navy'
      }`}
    >
      {/* Reading progress: 2px brand bar at the very top of the page. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 origin-left bg-brand transition-[width] duration-100 ease-out"
        style={{ width: `${progress * 100}%` }}
      />
      <nav aria-label="Main" className="mx-auto flex h-[92px] max-w-[1440px] items-center justify-between px-5 lg:px-8">
        <Logo />
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => {
            const isActive = activeSection === spyTargets[link.label]
            if (!link.dropdown) {
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex items-center gap-1.5 rounded-lg px-1 py-2 text-base font-medium transition hover:text-mist ${
                      isActive ? 'text-mist underline decoration-sun decoration-2 underline-offset-8' : 'text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            }
            const menuId = `nav-menu-${link.label.toLowerCase()}`
            const isOpen = openDropdown === link.label
            return (
              <li
                key={link.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  ref={(el) => {
                    dropdownButtonRefs.current[link.label] = el
                  }}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={menuId}
                  aria-haspopup="true"
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => setOpenDropdown(isOpen ? null : link.label)}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowDown') {
                      event.preventDefault()
                      setOpenDropdown(link.label)
                      // Focus lands on the first menu item once it renders.
                      requestAnimationFrame(() => {
                        dropdownMenuRefs.current[link.label]
                          ?.querySelector('a')
                          ?.focus()
                      })
                    }
                  }}
                  className={`flex items-center gap-1.5 rounded-lg px-1 py-2 text-base font-medium transition hover:text-mist ${
                    isActive ? 'text-mist underline decoration-sun decoration-2 underline-offset-8' : 'text-white'
                  }`}
                >
                  {link.label}
                  <svg
                    width="10"
                    height="6"
                    viewBox="0 0 10 6"
                    fill="none"
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  >
                    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
                {isOpen && (
                  <div
                    ref={(el) => {
                      dropdownMenuRefs.current[link.label] = el
                    }}
                    id={menuId}
                    role="menu"
                    aria-label={link.label}
                    className="absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-2"
                    onKeyDown={(event) => {
                      const items = Array.from(
                        dropdownMenuRefs.current[link.label]?.querySelectorAll('a') ?? [],
                      )
                      const index = items.indexOf(document.activeElement as HTMLAnchorElement)
                      if (event.key === 'ArrowDown') {
                        event.preventDefault()
                        items[(index + 1) % items.length]?.focus()
                      } else if (event.key === 'ArrowUp') {
                        event.preventDefault()
                        items[(index - 1 + items.length) % items.length]?.focus()
                      }
                    }}
                  >
                    <ul className="overflow-hidden rounded-xl bg-white py-2 shadow-[0_16px_40px_-8px_rgba(3,43,90,0.35)] ring-1 ring-black/5">
                      {link.dropdown.map((item) => (
                        <li key={item.label} role="none">
                          <a
                            role="menuitem"
                            href={item.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-4 py-2.5 text-base font-medium text-ink transition hover:bg-slate-100 hover:text-navy"
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            )
          })}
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
          onClick={() => {
            if (open) setMenuEntered(false)
            setOpen((v) => !v)
          }}
        >
          <svg width="26" height="20" viewBox="0 0 26 20" fill="none" aria-hidden="true">
            <path d="M1 1h24M1 10h24M1 19h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </nav>
      {open && (
        <div
          ref={menuRef}
          id="mobile-menu"
          className={`border-t border-white/10 px-5 pb-6 pt-3 transition-all duration-300 ease-out lg:hidden ${
            menuEntered ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
          }`}
        >
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={closeMobileMenu}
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
              onClick={closeMobileMenu}
              className="rounded-lg bg-sun px-5 py-3 text-center text-base font-medium text-navy"
            >
              Login
            </a>
            <a
              href="#cta"
              onClick={closeMobileMenu}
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
