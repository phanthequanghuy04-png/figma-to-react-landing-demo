/**
 * Lightweight CSS/SVG illustrations standing in for the Figma file's
 * section images. Each is built from divs/SVG only — no image assets.
 *
 * v2: the visuals are interactive — progress bars animate on scroll,
 * the theme picker really re-themes its preview, the clipper shows a
 * toast, the collaborator list types and counts online teammates from
 * state, and the terminal types its lines one by one.
 *
 * NOTE: FeatureSection renders these inside an aria-hidden wrapper (the
 * sample text duplicates the section copy, WCAG 1.1.1), so the buttons
 * and toast here are mouse/touch demo interactions for sighted users.
 */

import { useEffect, useRef, useState } from 'react'
import { useReveal } from '../hooks/useReveal'

export function NotesVisual() {
  const { ref, inView } = useReveal<HTMLDivElement>()
  const rows = [
    { w: '92%', label: 'Homepage wireframe', tone: 'bg-brand' },
    { w: '68%', label: 'Design system tokens', tone: 'bg-navy' },
    { w: '41%', label: 'Content migration', tone: 'bg-[#C2410C]' },
  ]
  return (
    <div ref={ref} className="relative">
      <div className="rounded-2xl bg-[#F7FAFF] p-5 ring-1 ring-slate-100 sm:p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-navy">Project — Website Redesign</p>
          <span className="rounded-full bg-sun px-2.5 py-1 text-[11px] font-bold text-navy">In progress</span>
        </div>
        <div className="mt-4 space-y-2.5">
          {rows.map((row, i) => (
            <div key={row.label}>
              <div className="mb-1 flex justify-between text-xs">
                <span className="font-medium text-ink">{row.label}</span>
                <span className="text-slate-600">{row.w}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                {/* Bars grow from 0 to their target width when scrolled into
                    view (staggered); useReveal reveals instantly under
                    prefers-reduced-motion, so the bars just appear full. */}
                <div
                  className={`h-full rounded-full ${row.tone}`}
                  style={{
                    width: inView ? row.w : '0%',
                    transition: `width 1s ease-out ${i * 150}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {['To do · 8', 'Doing · 5', 'Done · 12'].map((stat) => (
            <div key={stat} className="rounded-xl bg-white px-3 py-2.5 text-center ring-1 ring-slate-100">
              <span className="text-xs font-semibold text-navy">{stat}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-5 -right-3 hidden rounded-xl bg-navy px-4 py-3 text-white shadow-xl sm:block">
        <p className="text-xs font-bold">+24% faster delivery</p>
        <p className="text-[11px] text-white/70">vs. last quarter</p>
      </div>
    </div>
  )
}

export function CollabVisual() {
  const people = [
    { ini: 'AK', color: '#1D6AE5', note: 'Anna added 3 notes' },
    { ini: 'MT', color: '#043873', note: 'Minh is editing' },
    { ini: 'SL', color: '#C2410C', note: 'Sara commented' },
  ]
  // Online count lives in state and drifts 3 ↔ 4, like a live presence list.
  const [onlineCount, setOnlineCount] = useState(3)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      setOnlineCount((count) => (count >= 4 ? 3 : count + 1))
    }, 6000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="rounded-2xl bg-[#F7FAFF] p-5 ring-1 ring-slate-100 sm:p-6">
      <div className="flex items-center gap-3 rounded-xl bg-white p-4 ring-1 ring-slate-100">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
          AK
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-ink">Launch checklist — shared note</p>
          <p className="truncate text-xs text-slate-500">Edited by Anna · 2 min ago</p>
        </div>
        <span className="ml-auto shrink-0 rounded-full bg-[#E7F6EC] px-2.5 py-1 text-[11px] font-bold text-[#1E7A34]">
          Live
        </span>
      </div>
      <div className="mt-3 space-y-2.5">
        {people.map((p, i) => (
          <div key={p.ini} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-slate-100">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
              style={{ backgroundColor: p.color }}
            >
              {p.ini}
            </span>
            <p className="text-sm text-ink">{p.note}</p>
            {/* Minh is actively typing: three bouncing dots. */}
            {i === 1 && (
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand" style={{ animationDelay: '150ms' }} />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand" style={{ animationDelay: '300ms' }} />
              </span>
            )}
            <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-[#28C840]" />
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-slate-600">
        {onlineCount} teammate{onlineCount === 1 ? '' : 's'} online in this note right now
      </p>
    </div>
  )
}

export function ExtensionVisual() {
  const [saved, setSaved] = useState(false)
  const timerRef = useRef<number | null>(null)

  // Clear the pending toast timeout when the component unmounts.
  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    },
    [],
  )

  const clipPage = () => {
    setSaved(true)
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="relative overflow-hidden rounded-2xl bg-white text-left shadow-[0_24px_60px_-16px_rgba(0,0,0,0.45)] ring-1 ring-white/20">
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 flex-1 rounded-md bg-white px-3 py-1 text-xs text-slate-500 ring-1 ring-slate-200">
          blog.example.com/how-to-plan-a-launch
        </span>
      </div>
      <div className="flex gap-4 p-4 sm:p-5">
        <div className="min-w-0 flex-1">
          <div className="h-3.5 w-3/4 rounded bg-slate-200" />
          <div className="mt-2.5 h-3.5 w-full rounded bg-slate-100" />
          <div className="mt-2 h-3.5 w-5/6 rounded bg-slate-100" />
          <div className="mt-2 h-3.5 w-2/3 rounded bg-slate-100" />
          <div className="mt-4 h-24 rounded-xl bg-gradient-to-br from-mist to-brand/30" />
        </div>
        <div className="w-36 shrink-0 rounded-xl bg-navy p-3 text-white sm:w-44">
          <p className="text-xs font-bold">Web Clipper</p>
          <p className="mt-1 text-[11px] leading-relaxed text-white/75">
            Save this page to Whitepace as a note.
          </p>
          <button
            type="button"
            onClick={clipPage}
            className="mt-3 block w-full rounded-lg bg-sun px-3 py-2 text-center text-xs font-bold text-navy transition hover:bg-[#ffdf7a]"
          >
            Clip page
          </button>
          <span className="mt-2 block rounded-lg bg-white/10 px-3 py-2 text-center text-xs font-medium text-white">
            Screenshot
          </span>
        </div>
      </div>
      {/* Simulated save confirmation — disappears after 3 seconds. */}
      {saved && (
        <p role="status" className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white shadow-xl ring-1 ring-white/20">
          <span aria-hidden="true" className="text-[#7BE495]">✓</span> Saved to Whitepace
        </p>
      )}
    </div>
  )
}

const themes = [
  { name: 'Navy', color: '#043873', ink: '#FFFFFF' },
  { name: 'Blue', color: '#1D6AE5', ink: '#FFFFFF' },
  { name: 'Sun', color: '#FFE492', ink: '#043873' },
  { name: 'Orange', color: '#E8833A', ink: '#FFFFFF' },
  { name: 'Green', color: '#2EB67D', ink: '#FFFFFF' },
  { name: 'Purple', color: '#7C5CFF', ink: '#FFFFFF' },
]

export function CustomiseVisual() {
  const [activeTheme, setActiveTheme] = useState(0)
  const theme = themes[activeTheme]

  return (
    <div className="rounded-2xl bg-[#F7FAFF] p-5 ring-1 ring-slate-100 sm:p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-navy">Workspace theme</p>
        <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-500 ring-1 ring-slate-200">
          Rich Text · Markdown
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {themes.map((t, i) => (
          <button
            key={t.color}
            type="button"
            onClick={() => setActiveTheme(i)}
            aria-pressed={i === activeTheme}
            aria-label={`Apply ${t.name} theme`}
            className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold transition ${
              i === activeTheme ? 'ring-2 ring-navy ring-offset-2' : 'hover:scale-105'
            }`}
            style={{ backgroundColor: t.color, color: t.ink }}
          >
            {i === activeTheme && <span aria-hidden="true">✓</span>}
          </button>
        ))}
      </div>
      {/* Live preview: the accent strip, the highlighted heading and the
          theme name all follow the selected theme colour (state). */}
      <div className="mt-5 overflow-hidden rounded-xl bg-white ring-1 ring-slate-100">
        <div className="h-1.5 w-full transition-colors duration-300" style={{ backgroundColor: theme.color }} />
        <div className="p-4">
          {/* Decorative toolbar mock — glyphs only, hidden from AT. */}
          <div className="flex gap-1.5 border-b border-slate-100 pb-3" aria-hidden="true">
            {['B', 'I', 'H1', '•—', '🔗'].map((t) => (
              <span key={t} className="rounded-md bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-500 ring-1 ring-slate-100">
                {t}
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm font-bold text-ink">
            <span
              className="rounded px-1.5 py-0.5 transition-colors duration-300"
              style={{ backgroundColor: theme.color, color: theme.ink }}
            >
              Welcome to the new workspace
            </span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Plugins, custom themes and your own scripts — make Whitepace yours.
          </p>
          <p className="mt-3 text-xs font-semibold text-slate-500">
            Current theme: <span style={{ color: theme.color === '#FFE492' ? '#B98A00' : theme.color }}>{theme.name}</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export function DevicesVisual() {
  return (
    <div className="relative mx-auto max-w-[520px]">
      {/* Laptop */}
      <div className="rounded-t-2xl bg-white p-2.5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.5)] ring-1 ring-white/20">
        <div className="rounded-lg bg-gradient-to-br from-[#0A4A8A] to-navy p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
          </div>
          <div className="mt-4 space-y-2">
            <div className="h-3 w-2/3 rounded bg-white/80" />
            <div className="h-3 w-1/2 rounded bg-white/40" />
            <div className="mt-3 grid grid-cols-3 gap-2">
              {['#FFE492', '#4F9CF9', '#A7CEFC'].map((c) => (
                <div key={c} className="h-14 rounded-lg sm:h-16" style={{ backgroundColor: c, opacity: 0.9 }} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto h-2.5 w-[92%] rounded-b-xl bg-slate-200" />
      {/* Phone */}
      <div className="absolute -bottom-8 -right-2 w-24 rounded-2xl bg-white p-1.5 shadow-xl ring-1 ring-black/10 sm:-right-6 sm:w-28">
        <div className="rounded-xl bg-navy p-2.5">
          <div className="h-2 w-2/3 rounded bg-white/70" />
          <div className="mt-2 space-y-1.5">
            <div className="h-6 rounded-md bg-white/15" />
            <div className="h-6 rounded-md bg-white/15" />
            <div className="h-6 rounded-md bg-sun/90" />
          </div>
        </div>
      </div>
      {/* Tablet */}
      <div className="absolute -bottom-6 -left-2 hidden w-32 rounded-xl bg-white p-1.5 shadow-xl ring-1 ring-black/10 sm:-left-8 sm:block">
        <div className="rounded-lg bg-[#F7FAFF] p-2.5">
          <div className="h-2 w-1/2 rounded bg-slate-300" />
          <div className="mt-2 h-12 rounded-md bg-mist/50" />
        </div>
      </div>
    </div>
  )
}

const terminalLines = [
  'aes-256-gcm  ·  key derived locally',
  'open format  ·  export anytime',
  'zero-knowledge sync enabled',
]

export function DataVisual() {
  const { ref, inView } = useReveal<HTMLDivElement>()
  const [shownLines, setShownLines] = useState(0)

  // Type the terminal lines one by one once scrolled into view.
  // Under prefers-reduced-motion all lines appear instantly.
  useEffect(() => {
    if (!inView || shownLines >= terminalLines.length) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShownLines(terminalLines.length)
      return
    }
    const id = window.setTimeout(() => setShownLines((n) => n + 1), 550)
    return () => window.clearTimeout(id)
  }, [inView, shownLines])

  return (
    <div ref={ref} className="rounded-2xl bg-[#F7FAFF] p-5 ring-1 ring-slate-100 sm:p-6">
      <div className="flex items-center gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy text-white">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="4" y="10" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" />
            <path d="M8 10V7a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="12" cy="15" r="1.6" fill="currentColor" />
          </svg>
        </span>
        <div>
          <p className="text-sm font-bold text-ink sm:text-base">End-To-End Encryption (E2EE)</p>
          <p className="text-xs text-slate-500 sm:text-sm">No-one but you can read your notes.</p>
        </div>
      </div>
      <div className="mt-5 min-h-[128px] space-y-2.5 font-mono text-[11px] leading-relaxed sm:text-xs">
        {terminalLines.slice(0, shownLines).map((line) => (
          <p key={line} className="rounded-lg bg-navy px-3.5 py-2.5 text-mist">
            <span className="text-[#7BE495]">$</span> {line}
          </p>
        ))}
        {/* Blinking cursor while lines are still typing. */}
        {shownLines < terminalLines.length && (
          <p className="rounded-lg bg-navy px-3.5 py-2.5 text-mist" aria-hidden="true">
            <span className="text-[#7BE495]">$</span>{' '}
            <span className="inline-block h-3.5 w-2 animate-pulse bg-[#7BE495] align-middle" />
          </p>
        )}
      </div>
      <div className="mt-5 flex items-center gap-2 rounded-xl bg-white px-4 py-3 ring-1 ring-slate-100">
        <span className="text-lg" aria-hidden="true">✓</span>
        <p className="text-sm text-ink">
          <span className="font-bold">Open source.</span> Your notes are saved to an open format.
        </p>
      </div>
    </div>
  )
}
