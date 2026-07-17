import { useEffect, useState } from 'react'
import { GoldEyeIcon } from '../icons/GoldEyeIcon'
import { rooms } from '../../content'
import { ScrollTrigger } from '../../lib/gsapSetup'
import { scrollToId } from '../../lib/lenisSetup'
import { useLang } from '../../i18n/LanguageContext'
import type { DictKey } from '../../i18n/dict'
import daliMuse from '../../assets/dali/muse-illustration.jpg'
import teacassoMuse from '../../assets/teacasso/muse-illustration.jpg'
import michaelMuse from '../../assets/michaelangelo/muse-illustration.jpg'
import './Wayfinding.css'

interface WayfindingProps {
  visible: boolean
}

// §5.1 — hovering a room name previews that room's muse/world before you click.
const roomPreview: Record<string, string> = {
  dali: daliMuse,
  teacasso: teacassoMuse,
  michaelangelo: michaelMuse,
}

const brandRooms = new Set(['dali', 'teacasso', 'michaelangelo'])

export function Wayfinding({ visible }: WayfindingProps) {
  const [activeId, setActiveId] = useState(rooms[0].id)
  const { t } = useLang()

  useEffect(() => {
    const triggers = rooms
      .map((room) => {
        const el = document.getElementById(room.id)
        if (!el) return null
        return ScrollTrigger.create({
          trigger: el,
          start: 'top center',
          end: 'bottom center',
          onToggle: (self) => {
            if (self.isActive) setActiveId(room.id)
          },
        })
      })
      .filter((t): t is ScrollTrigger => t !== null)

    return () => triggers.forEach((t) => t.kill())
  }, [])

  return (
    <nav
      className="wayfinding"
      data-visible={visible}
      aria-label="Museum floor plan"
    >
      <button
        type="button"
        className="wayfinding__mark"
        onClick={() => scrollToId('opening')}
        aria-label="Return to the museum entrance"
      >
        <GoldEyeIcon glow />
      </button>
      <ol className="wayfinding__rooms">
        {rooms.map((room) => (
          <li key={room.id}>
            <button
              type="button"
              className="wayfinding__room"
              data-active={room.id === activeId}
              onClick={() => scrollToId(room.id)}
              aria-current={room.id === activeId ? 'true' : undefined}
            >
              {roomPreview[room.id] && (
                <span className="wayfinding__preview" aria-hidden="true">
                  <img src={roomPreview[room.id]} alt="" loading="lazy" />
                </span>
              )}
              <span className="wayfinding__dot" aria-hidden="true" />
              <span className="wayfinding__label">
                {brandRooms.has(room.id) ? room.label : t(`room.${room.id}` as DictKey)}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}
