import { useEffect, useRef } from 'react'
import type React from 'react'
import { gsap } from '@/lib/gsapSetup'
import { prefersReducedMotion } from '@/lib/motion'
import { cn } from '@/lib/utils'

export type TextRevealPreset = 'blur' | 'fade-in-blur' | 'scale' | 'fade' | 'slide'
export type TextRevealPer = 'word' | 'char' | 'line'

export type TextRevealProps = {
  children: string
  per?: TextRevealPer
  as?: keyof React.JSX.IntrinsicElements
  className?: string
  preset?: TextRevealPreset
  delay?: number
  speedReveal?: number
  speedSegment?: number
  trigger?: boolean
  onAnimationComplete?: () => void
  onAnimationStart?: () => void
  segmentWrapperClassName?: string
  style?: React.CSSProperties
}

/**
 * NOTE: This is the shadcn `TextReveal` component re-implemented on GSAP instead of
 * Framer Motion. The provided `motion/react` version throws duplicate-React "Invalid
 * hook call" errors under this project's Vite 8 (rolldown) + React 19.2 toolchain; the
 * GSAP port keeps the same props/presets and visual, and reuses the animation engine
 * the rest of the site already depends on. Reduced-motion shows the text instantly.
 */
const fromVars: Record<TextRevealPreset, gsap.TweenVars> = {
  blur: { opacity: 0, filter: 'blur(12px)' },
  'fade-in-blur': { opacity: 0, filter: 'blur(12px)', y: 20 },
  scale: { opacity: 0, scale: 0 },
  fade: { opacity: 0 },
  slide: { opacity: 0, y: 20 },
}

const toVars: Record<TextRevealPreset, gsap.TweenVars> = {
  blur: { opacity: 1, filter: 'blur(0px)' },
  'fade-in-blur': { opacity: 1, filter: 'blur(0px)', y: 0 },
  scale: { opacity: 1, scale: 1 },
  fade: { opacity: 1 },
  slide: { opacity: 1, y: 0 },
}

const defaultStagger: Record<TextRevealPer, number> = {
  char: 0.03,
  line: 0.1,
  word: 0.05,
}

function splitText(text: string, per: TextRevealPer): string[] {
  if (per === 'line') return text.split('\n')
  if (per === 'char') return text.split('')
  return text.split(/(\s+)/)
}

export function TextReveal({
  children,
  per = 'word',
  as = 'p',
  className,
  preset = 'fade',
  delay = 0,
  speedReveal = 1,
  speedSegment = 1,
  trigger = true,
  onAnimationComplete,
  onAnimationStart,
  segmentWrapperClassName,
  style,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const segments = splitText(children, per)
  const Tag = as as React.ElementType

  useEffect(() => {
    const el = ref.current
    if (!el || !trigger) return
    const pieces = el.querySelectorAll<HTMLElement>('[data-tr-piece]')
    if (!pieces.length) return

    if (prefersReducedMotion()) {
      gsap.set(pieces, toVars[preset])
      onAnimationComplete?.()
      return
    }

    onAnimationStart?.()
    const tween = gsap.fromTo(pieces, fromVars[preset], {
      ...toVars[preset],
      duration: 0.5 / speedSegment,
      ease: 'power2.out',
      delay,
      stagger: defaultStagger[per] / speedReveal,
      onComplete: onAnimationComplete,
    })
    return () => {
      tween.kill()
    }
    // Re-run when trigger flips true.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger])

  return (
    <Tag ref={ref} className={className} style={style}>
      <span className="sr-only">{children}</span>
      {segments.map((segment, index) => {
        const piece = (
          <span
            key={`${per}-${index}`}
            data-tr-piece
            aria-hidden="true"
            style={{ display: 'inline-block', whiteSpace: 'pre', willChange: 'transform, opacity, filter' }}
          >
            {segment}
          </span>
        )
        if (!segmentWrapperClassName) return piece
        return (
          <span key={`${per}-${index}`} className={cn(per === 'line' ? 'block' : 'inline-block', segmentWrapperClassName)}>
            {piece}
          </span>
        )
      })}
    </Tag>
  )
}

export default TextReveal
