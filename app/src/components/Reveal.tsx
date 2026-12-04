import type { CSSProperties, ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'

type RevealProps = {
  children: ReactNode
  /** Stagger delay in milliseconds before the reveal starts. */
  delay?: number
  className?: string
}

/**
 * Scroll-reveal wrapper: fades in and slides up 12px when it enters the
 * viewport (see `.reveal` in index.css). Use `delay` to stagger cards in
 * a group, e.g. 0 / 80 / 160ms.
 */
export default function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const { ref, inView } = useReveal<HTMLDivElement>()
  const style: CSSProperties = delay > 0 ? { transitionDelay: `${delay}ms` } : {}
  return (
    <div
      ref={ref}
      style={style}
      className={`reveal${inView ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
    >
      {children}
    </div>
  )
}
