import type { CSSProperties, ReactNode } from 'react'
import './ShatterImage.css'

interface Shard {
  clip: string
  sx: string
  sy: string
  sr: string
}

/** Seven angular shards that together tile the full frame; each drifts out then back. */
const SHARDS: Shard[] = [
  { clip: 'polygon(0 0, 52% 0, 34% 46%, 0 38%)', sx: '-22%', sy: '-18%', sr: '-14deg' },
  { clip: 'polygon(52% 0, 100% 0, 100% 30%, 34% 46%)', sx: '20%', sy: '-20%', sr: '12deg' },
  { clip: 'polygon(100% 30%, 100% 68%, 60% 60%, 34% 46%)', sx: '26%', sy: '4%', sr: '10deg' },
  { clip: 'polygon(0 38%, 34% 46%, 30% 100%, 0 100%)', sx: '-24%', sy: '18%', sr: '9deg' },
  { clip: 'polygon(34% 46%, 60% 60%, 64% 100%, 30% 100%)', sx: '-4%', sy: '26%', sr: '-11deg' },
  { clip: 'polygon(60% 60%, 100% 68%, 100% 100%, 64% 100%)', sx: '22%', sy: '22%', sr: '13deg' },
  { clip: 'polygon(34% 46%, 100% 30%, 100% 68%, 60% 60%)', sx: '8%', sy: '-6%', sr: '-8deg' },
]

interface ShatterImageProps {
  children: ReactNode
}

/**
 * Wraps card media so that on hover/focus it visibly explodes into geometric shards
 * and reassembles (see brief §4.5 — intentional cubist deconstruction, not a glitch).
 * Pure CSS keyframes (there-and-back), transform/opacity only. Decorative: the media
 * underneath stays fully visible and readable without the effect (touch/reduced-motion).
 */
export function ShatterImage({ children }: ShatterImageProps) {
  return (
    <div className="shatter-image">
      <div className="shatter-image__base">{children}</div>
      <div className="shatter-image__shards" aria-hidden="true">
        {SHARDS.map((shard, i) => (
          <div
            key={i}
            className="shatter-image__shard"
            style={
              {
                clipPath: shard.clip,
                '--sx': shard.sx,
                '--sy': shard.sy,
                '--sr': shard.sr,
                '--sd': `${i * 40}ms`,
              } as CSSProperties
            }
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  )
}
