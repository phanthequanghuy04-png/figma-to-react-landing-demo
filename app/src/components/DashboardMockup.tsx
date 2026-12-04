/**
 * Pure CSS/SVG product screenshot used in place of the Figma file's
 * dashboard image: a Whitepace workspace with sidebar, task list and
 * progress bars. Built with divs so the demo has no image dependency.
 */
const tasks = [
  { label: 'Design new landing page', tag: 'Design', color: '#FFE492', done: true, progress: 100 },
  { label: 'Review Q3 roadmap', tag: 'Planning', color: '#A7CEFC', done: true, progress: 100 },
  { label: 'Prepare sprint retro notes', tag: 'Team', color: '#FFC1C1', done: false, progress: 64 },
  { label: 'Update onboarding docs', tag: 'Docs', color: '#C3F0C8', done: false, progress: 32 },
]

export default function DashboardMockup() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-white text-left shadow-[0_24px_60px_-16px_rgba(3,43,90,0.45)] ring-1 ring-black/5">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 hidden flex-1 items-center rounded-md bg-white px-3 py-1 text-xs text-slate-500 ring-1 ring-slate-200 sm:flex">
          whitepace.app/workspace
        </span>
      </div>
      <div className="flex">
        {/* Sidebar */}
        <div className="hidden w-40 shrink-0 flex-col gap-1 border-r border-slate-100 bg-[#F7FAFF] p-3 sm:flex">
          <div className="mb-2 flex items-center gap-2 px-2 py-1">
            <span className="h-6 w-6 rounded-md bg-navy" />
            <span className="text-xs font-bold text-navy">whitepace</span>
          </div>
          {['Dashboard', 'Projects', 'Calendar', 'Files'].map((item, i) => (
            <span
              key={item}
              className={`rounded-md px-2.5 py-2 text-xs font-medium ${
                i === 0 ? 'bg-brand text-white' : 'text-slate-500'
              }`}
            >
              {item}
            </span>
          ))}
          <div className="mt-auto rounded-lg bg-sun/60 p-2.5">
            <p className="text-[11px] font-bold text-navy">Weekly goal</p>
            <p className="text-[11px] text-navy/70">18 of 24 tasks done</p>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white">
              <div className="h-full w-3/4 rounded-full bg-brand" />
            </div>
          </div>
        </div>
        {/* Main panel */}
        <div className="min-w-0 flex-1 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-ink sm:text-base">Good morning, team</p>
              <p className="text-xs text-slate-500">Tuesday, Dec 4 · 4 projects active</p>
            </div>
            <span className="hidden rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-white sm:block">
              + New task
            </span>
          </div>
          <div className="mt-4 space-y-2.5">
            {tasks.map((task) => (
              <div
                key={task.label}
                className="flex items-center gap-3 rounded-lg border border-slate-100 bg-white px-3 py-2.5"
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                    task.done ? 'border-brand bg-brand text-white' : 'border-slate-300 text-transparent'
                  }`}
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
                <div className="min-w-0 flex-1">
                  <p
                    className={`truncate text-xs font-medium sm:text-sm ${
                      task.done ? 'text-slate-500 line-through' : 'text-ink'
                    }`}
                  >
                    {task.label}
                  </p>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-brand"
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                </div>
                <span
                  className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold text-navy"
                  style={{ backgroundColor: task.color }}
                >
                  {task.tag}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2">
            <div className="flex -space-x-2">
              {['AK', 'MT', 'SL', '+5'].map((ini, i) => (
                <span
                  key={ini}
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white ring-2 ring-white ${
                    ['bg-brand', 'bg-navy', 'bg-[#C2410C]', 'bg-slate-500'][i]
                  }`}
                >
                  {ini}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-500">Anna, Minh and 5 others are online</p>
          </div>
        </div>
      </div>
    </div>
  )
}
