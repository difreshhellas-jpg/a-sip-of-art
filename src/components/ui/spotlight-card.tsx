import { useEffect, useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { registerGlowCard } from './spotlightRegistry'
import './glow-card.css'

interface GlowCardProps {
  /** Hue in degrees (0-360) — pass the world's accent hue instead of a preset color name. */
  hue: number
  /** Saturation percent, 0-100. Defaults to 70. */
  saturation?: number
  className?: string
  children: ReactNode
}

/**
 * Pointer-tracking spotlight card, adapted from the GlowCard reference component.
 * Hue/saturation are per-world props (see brief §2 mod #1) rather than a fixed preset
 * enum, and all instances share one pointermove listener (see spotlightRegistry.ts).
 */
export function GlowCard({ hue, saturation = 70, className = '', children }: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    return registerGlowCard(el)
  }, [])

  const style = {
    '--spotlight-hue': hue,
    '--spotlight-sat': `${saturation}%`,
  } as CSSProperties

  return (
    <div
      ref={ref}
      className={`glow-card rounded-xl border border-white/10 bg-black/25 backdrop-blur-[2px] ${className}`}
      style={style}
    >
      <div className="glow-card__spotlight" aria-hidden="true" />
      <div className="glow-card__content">{children}</div>
    </div>
  )
}
