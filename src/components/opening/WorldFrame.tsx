import type { CSSProperties } from 'react'
import type { WorldId } from '../../content'
import { worlds } from '../../content'
import { scrollToId } from '../../lib/lenisSetup'
import { useLang } from '../../i18n/LanguageContext'
import type { DictKey } from '../../i18n/dict'
import daliMuse from '../../assets/dali/muse-illustration.jpg'
import teacassoMuse from '../../assets/teacasso/muse-illustration.jpg'
import michaelMuse from '../../assets/michaelangelo/muse-illustration.jpg'

const displayFont: Record<WorldId, string> = {
  dali: 'var(--font-dali)',
  teacasso: 'var(--font-teacasso)',
  michaelangelo: 'var(--font-michael)',
}

const muses: Record<WorldId, string> = {
  dali: daliMuse,
  teacasso: teacassoMuse,
  michaelangelo: michaelMuse,
}

// Anchor each portrait muse so the figure/face sits well inside the frame.
const museAnchor: Record<WorldId, string> = {
  dali: '50% 36%',
  teacasso: '50% 28%',
  michaelangelo: '52% 30%',
}

const museAlt: Record<WorldId, string> = {
  dali: 'Surrealist collage muse — a moustachioed figure among melting clocks and drawers',
  teacasso: 'Cubist muse holding a shard-teacup like a paintbrush',
  michaelangelo: 'Marble bust dissolving into molten chocolate and gold leaf',
}

interface WorldFrameProps {
  world: WorldId
  /** Reveal state driven by the opening (React + CSS, so it never depends on scroll/rAF). */
  revealed?: boolean
  revealIndex?: number
  onHover?: (world: WorldId | null) => void
}

export function WorldFrame({ world, revealed = true, revealIndex = 0, onHover }: WorldFrameProps) {
  const def = worlds[world]
  const { t } = useLang()

  return (
    <div
      className={`world-frame world-frame--${world}`}
      data-world={world}
      style={{
        opacity: revealed ? 1 : 0,
        transform: revealed ? 'none' : 'translateY(40px)',
        transitionDelay: `${1 + revealIndex * 0.15}s`,
      }}
      onMouseEnter={() => onHover?.(world)}
      onMouseLeave={() => onHover?.(null)}
    >
      <div className="world-frame__clip" aria-hidden="true">
        <div className="world-frame__media" style={{ '--muse-anchor': museAnchor[world] } as CSSProperties}>
          <img className="world-frame__muse-img" src={muses[world]} alt={museAlt[world]} />
        </div>
        {world === 'dali' && (
          <svg width="0" height="0" aria-hidden="true">
            <filter id="dali-liquid-warp">
              <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="7" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="0">
                <animate attributeName="scale" values="0;28;0" dur="2.6s" repeatCount="indefinite" />
              </feDisplacementMap>
            </filter>
          </svg>
        )}
        {world === 'michaelangelo' && <span className="world-frame__light-sweep" aria-hidden="true" />}
      </div>

      <div className="world-frame__caption">
        <h3 style={{ fontFamily: displayFont[world] }}>{def.name}</h3>
        <button type="button" className="world-frame__cta" onClick={() => scrollToId(world)}>
          {t(`cta.${world}` as DictKey)}
        </button>
      </div>
    </div>
  )
}
