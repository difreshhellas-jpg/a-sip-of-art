import { useEffect, useRef } from 'react'
import type { ElementType, ReactNode } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsapSetup'
import { prefersReducedMotion } from '../../lib/motion'

interface ScrollRevealProps {
  children: ReactNode
  as?: ElementType
  className?: string
  /** Extra delay (s) — use to stagger siblings. */
  delay?: number
  /** Travel distance in px (rise from below). */
  y?: number
  start?: string
  [key: string]: unknown
}

/**
 * Reveals its content from the bottom up (rise + fade) the first time it scrolls into
 * view. Crafted easing + generous duration so it whispers rather than reads as AOS slop
 * (10K checklist #6). Reduced-motion shows content immediately.
 */
export function ScrollReveal({
  children,
  as,
  className,
  delay = 0,
  y = 42,
  start = 'top 88%',
  ...rest
}: ScrollRevealProps) {
  const Tag: ElementType = as ?? 'div'
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      gsap.set(el, { opacity: 1, y: 0 })
      return
    }
    gsap.set(el, { opacity: 0, y })
    const st = ScrollTrigger.create({
      trigger: el,
      start,
      once: true,
      onEnter: () =>
        gsap.to(el, { opacity: 1, y: 0, duration: 0.95, delay, ease: 'power3.out' }),
    })
    return () => st.kill()
  }, [delay, y, start])

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}
