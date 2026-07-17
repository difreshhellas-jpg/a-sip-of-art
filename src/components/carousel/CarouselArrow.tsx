import type { WorldId } from '../../content'

interface CarouselArrowProps {
  world: WorldId
  direction: 'prev' | 'next'
}

/** World-specific arrow chrome for the product carousels (see brief §4.10 — never one generic style). */
export function CarouselArrow({ world, direction }: CarouselArrowProps) {
  const flip = direction === 'prev' ? 'scale(-1,1)' : undefined

  if (world === 'dali') {
    return (
      <svg viewBox="0 0 48 32" width="32" height="22" aria-hidden="true">
        <g transform={flip} style={flip ? { transformOrigin: '24px 16px' } : undefined}>
          <path
            d="M4 16 C 16 10, 26 22, 40 16"
            fill="none"
            stroke="var(--dali-teal)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M32 10 C 34 15, 30 17, 40 16 C 34 17, 36 22, 32 24" fill="none" stroke="var(--dali-teal)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="41" cy="19" r="1.6" fill="var(--dali-teal)" />
        </g>
      </svg>
    )
  }

  if (world === 'teacasso') {
    return (
      <svg viewBox="0 0 48 32" width="32" height="22" aria-hidden="true">
        <g transform={flip} style={flip ? { transformOrigin: '24px 16px' } : undefined}>
          <polygon
            points="6,16 20,6 34,6 42,16 34,26 20,26"
            fill="none"
            stroke="var(--teacasso-brass)"
            strokeWidth="2"
          />
          <path d="M18 16 L30 16 M25 10 L32 16 L25 22" fill="none" stroke="var(--teacasso-brass)" strokeWidth="2" strokeLinecap="square" />
        </g>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 48 32" width="32" height="22" aria-hidden="true">
      <g transform={flip} style={flip ? { transformOrigin: '24px 16px' } : undefined}>
        <line x1="6" y1="16" x2="38" y2="16" stroke="var(--michael-gold)" strokeWidth="1.5" />
        <path d="M30 8 L40 16 L30 24" fill="none" stroke="var(--michael-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="8" cy="16" r="2" fill="var(--michael-gold)" />
        <path d="M6 12 C 8 10, 10 10, 10 12" fill="none" stroke="var(--michael-gold)" strokeWidth="1" />
        <path d="M6 20 C 8 22, 10 22, 10 20" fill="none" stroke="var(--michael-gold)" strokeWidth="1" />
      </g>
    </svg>
  )
}
