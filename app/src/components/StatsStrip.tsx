import { stats } from '../data/content'
import { useCountUp } from '../hooks/useCountUp'
import { useReveal } from '../hooks/useReveal'
import Reveal from './Reveal'

/**
 * Stats strip (v2 addition — not in the original Figma file). Four figures
 * from content.ts with a count-up animation when the strip scrolls into
 * view. The figures are clearly labelled as illustrative demo data, not
 * real Whitepace metrics.
 */
export default function StatsStrip() {
  const { ref, inView } = useReveal<HTMLElement>()

  return (
    <section ref={ref} aria-label="Whitepace in numbers" className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-14 lg:px-8">
        <Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {stats.items.map((stat) => (
              <StatItem key={stat.label} stat={stat} start={inView} />
            ))}
          </dl>
          <p className="mt-10 text-center text-sm text-muted">{stats.note}</p>
        </Reveal>
      </div>
    </section>
  )
}

function StatItem({
  stat,
  start,
}: {
  stat: (typeof stats.items)[number]
  start: boolean
}) {
  const value = useCountUp(stat.value, 1500, start)
  return (
    <div className="flex flex-col text-center">
      <dt className="order-2 mt-2 text-base font-medium text-muted">{stat.label}</dt>
      <dd className="order-1 text-4xl font-bold tracking-tight text-navy sm:text-5xl">
        {value.toFixed(stat.decimals)}
        {stat.suffix}
      </dd>
    </div>
  )
}
