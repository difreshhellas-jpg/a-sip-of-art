import type { CSSProperties, ReactNode } from 'react'
import './PedestalMedia.css'

interface PedestalMediaProps {
  children: ReactNode
}

const SPARKS = Array.from({ length: 9 }, (_, i) => {
  const angle = (i / 9) * Math.PI * 2
  return {
    dx: `${Math.cos(angle) * 46}px`,
    dy: `${Math.sin(angle) * 40 - 10}px`,
    delay: `${i * 30}ms`,
  }
})

/**
 * Michaelangelo card media staged "on a pedestal": on hover/focus it does a slow, small
 * 3D rotateY, throws a sparse golden particle burst, and sweeps directional light rays
 * (§4.6). The 3D transform lives on an inner wrapper so it never collides with the GSAP
 * transform (float-bob) applied to the card root.
 */
export function PedestalMedia({ children }: PedestalMediaProps) {
  return (
    <div className="pedestal-media">
      <div className="pedestal-media__spotlight" aria-hidden="true" />
      <div className="pedestal-media__tilt">
        {children}
        <span className="pedestal-media__rays" aria-hidden="true" />
      </div>
      <div className="pedestal-media__sparks" aria-hidden="true">
        {SPARKS.map((s, i) => (
          <span
            key={i}
            className="pedestal-media__spark"
            style={{ '--dx': s.dx, '--dy': s.dy, '--delay': s.delay } as CSSProperties}
          />
        ))}
      </div>
    </div>
  )
}
