import { useState } from 'react'
import { dashboardTasks } from '../data/content'
import { useReveal } from '../hooks/useReveal'

/**
 * Pure CSS/SVG product screenshot used in place of the Figma file's
 * dashboard image — now a working mini-app: the task list has real
 * checkboxes, ticking one updates the weekly-goal count (18 of 24 = 75%)
 * live, the progress bars animate when the mockup scrolls into view, the
 * date is always today, and the online avatar pulses gently.
 */
export default function DashboardMockup() {
  const [tasks, setTasks] = useState(dashboardTasks)
  const { ref, inView } = useReveal<HTMLDivElement>()

  const done = tasks.filter((task) => task.done).length
  const total = tasks.length
  const percent = Math.round((done / total) * 100)
  const visibleTasks = tasks.slice(0, 4)

  const toggleTask = (label: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.label !== label) return task
        const nextDone = !task.done
        // Un-ticking restores the task's original in-progress value.
        const original = dashboardTasks.find((t) => t.label === label)
        return {
          ...task,
          done: nextDone,
          progress: nextDone ? 100 : (original?.progress ?? 0),
        }
      }),
    )
  }

  // Today, never a hardcoded date ("Tuesday, Dec 4" in v1). Computed once
  // in the state initializer so render stays pure.
  const [today] = useState(() =>
    new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    }),
  )

  return (
    <div
      ref={ref}
      role="group"
      aria-label="Whitepace dashboard demo — interactive task list"
      className="w-full overflow-hidden rounded-xl bg-white text-left shadow-[0_24px_60px_-16px_rgba(3,43,90,0.45)] ring-1 ring-black/5"
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
        <span aria-hidden="true" className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span aria-hidden="true" className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span aria-hidden="true" className="h-3 w-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 hidden flex-1 items-center rounded-md bg-white px-3 py-1 text-xs text-slate-500 ring-1 ring-slate-200 sm:flex">
          whitepace.app/workspace
        </span>
      </div>
      <div className="flex">
        {/* Sidebar */}
        <div className="hidden w-40 shrink-0 flex-col gap-1 border-r border-slate-100 bg-[#F7FAFF] p-3 sm:flex">
          <div className="mb-2 flex items-center gap-2 px-2 py-1">
            <span aria-hidden="true" className="h-6 w-6 rounded-md bg-navy" />
            <span className="text-xs font-bold text-navy">whitepace</span>
          </div>
          {['Dashboard', 'Projects', 'Calendar', 'Files'].map((item, i) => (
            <span
              key={item}
              aria-hidden="true"
              className={`rounded-md px-2.5 py-2 text-xs font-medium ${
                i === 0 ? 'bg-brand text-white' : 'text-slate-500'
              }`}
            >
              {item}
            </span>
          ))}
          <div className="mt-auto rounded-lg bg-sun/60 p-2.5">
            <p className="text-[11px] font-bold text-navy">Weekly goal</p>
            <p className="text-[11px] text-navy/70" aria-live="polite">
              {done} of {total} tasks done
            </p>
            <div
              className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Weekly goal: ${done} of ${total} tasks done`}
            >
              <div
                className="h-full rounded-full bg-brand transition-[width] duration-700 ease-out"
                style={{ width: inView ? `${percent}%` : '0%' }}
              />
            </div>
          </div>
        </div>
        {/* Main panel */}
        <div className="min-w-0 flex-1 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-ink sm:text-base">Good morning, team</p>
              <p className="text-xs text-slate-500">{today} · 4 projects active</p>
            </div>
            <span aria-hidden="true" className="hidden rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-white sm:block">
              + New task
            </span>
          </div>
          <ul className="mt-4 space-y-2.5">
            {visibleTasks.map((task) => (
              <li
                key={task.label}
                className="flex items-center gap-3 rounded-lg border border-slate-100 bg-white px-3 py-2.5"
              >
                <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTask(task.label)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                      task.done
                        ? 'border-brand bg-brand text-white'
                        : 'border-slate-300 text-transparent'
                    } peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#005fcc]`}
                  >
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path
                        d="M2 6.5 4.8 9 10 3"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block truncate text-xs font-medium sm:text-sm ${
                        task.done ? 'text-slate-500 line-through' : 'text-ink'
                      }`}
                    >
                      {task.label}
                    </span>
                    <span className="mt-1.5 block h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <span
                        className="block h-full rounded-full bg-brand transition-[width] duration-700 ease-out"
                        style={{ width: inView ? `${task.progress}%` : '0%' }}
                      />
                    </span>
                  </span>
                </label>
                <span
                  className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold text-navy"
                  style={{ backgroundColor: task.color }}
                >
                  {task.tag}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-2">
            <div className="flex -space-x-2" aria-hidden="true">
              {['AK', 'MT', 'SL', '+5'].map((ini, i) => (
                <span
                  key={ini}
                  className={`relative flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white ring-2 ring-white ${
                    ['bg-brand', 'bg-navy', 'bg-[#C2410C]', 'bg-slate-500'][i]
                  }`}
                >
                  {ini}
                  {i === 0 && (
                    <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 animate-pulse rounded-full bg-[#22C55E] ring-2 ring-white" />
                  )}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-500">
              <span aria-hidden="true" className="mr-1.5 inline-block h-2 w-2 animate-pulse rounded-full bg-[#22C55E]" />
              Anna, Minh and 5 others are online
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
