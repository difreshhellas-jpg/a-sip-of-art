import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../lib/motion'
import type { WorldId } from '../../content'
import { Hero } from './Hero'
import { HeroVideoBackground } from './HeroVideoBackground'
import { useLang } from '../../i18n/LanguageContext'
import introVideo from '../../assets/shared/intro.mp4'
import './Opening.css'

const SEEN_KEY = 'sipOfArt_openingSeen'
const MAX_INTRO_MS = 8000 // safety fallback if the video never fires 'ended'
const ZOOM_MS = 1300 // must match the CSS transition on .opening__intro

interface OpeningProps {
  onComplete: () => void
}

export function Opening({ onComplete }: OpeningProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const introVideoRef = useRef<HTMLVideoElement>(null)
  const advancedRef = useRef(false)
  const advanceRef = useRef<() => void>(() => {})
  const [worldsAlive, setWorldsAlive] = useState(false)
  const [zoomingOut, setZoomingOut] = useState(false)
  const [introGone, setIntroGone] = useState(false)
  const [hoveredWorld, setHoveredWorld] = useState<WorldId | null>(null)
  const { t } = useLang()

  useEffect(() => {
    const video = introVideoRef.current
    const reduced = prefersReducedMotion()
    const seen = sessionStorage.getItem(SEEN_KEY) === 'true'
    let unmountTimer = 0

    function advance() {
      if (advancedRef.current) return
      advancedRef.current = true
      // Reveal the hero (title TextReveal + ambient-video background) and start the
      // CSS-driven zoom-out of the intro overlay.
      setWorldsAlive(true)
      setZoomingOut(true)
      unmountTimer = window.setTimeout(
        () => {
          sessionStorage.setItem(SEEN_KEY, 'true')
          setIntroGone(true)
          onComplete()
        },
        reduced ? 450 : ZOOM_MS,
      )
    }
    advanceRef.current = advance

    if (seen) {
      advance()
      return () => window.clearTimeout(unmountTimer)
    }

    if (video) {
      // If muted autoplay is blocked, don't strand the visitor on a black screen —
      // go straight to the hero instead of waiting out the fallback timer.
      const playPromise = video.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => window.setTimeout(advance, 400))
      }
      video.addEventListener('ended', advance, { once: true })
    }

    const skip = () => advance()
    window.addEventListener('wheel', skip, { passive: true, once: true })
    window.addEventListener('touchstart', skip, { passive: true, once: true })
    window.addEventListener('keydown', skip, { once: true })
    const timer = window.setTimeout(advance, MAX_INTRO_MS)

    return () => {
      video?.removeEventListener('ended', advance)
      window.removeEventListener('wheel', skip)
      window.removeEventListener('touchstart', skip)
      window.removeEventListener('keydown', skip)
      window.clearTimeout(timer)
      window.clearTimeout(unmountTimer)
    }
  }, [onComplete])

  return (
    <section id="opening" className="opening">
      <div className="opening__stage" ref={stageRef}>
        <HeroVideoBackground active={worldsAlive} stageRef={stageRef} hoveredWorld={hoveredWorld} />
        <Hero titleTrigger={worldsAlive} onHoverWorld={setHoveredWorld} />

        {!introGone && (
          <div
            className="opening__intro"
            data-out={zoomingOut}
            data-reduced={prefersReducedMotion()}
            onClick={() => advanceRef.current()}
          >
            <video
              ref={introVideoRef}
              className="opening__intro-video"
              src={introVideo}
              muted
              playsInline
              autoPlay
              preload="auto"
              aria-hidden="true"
            />
            <button
              type="button"
              className="opening__skip"
              onClick={(e) => {
                e.stopPropagation()
                advanceRef.current()
              }}
            >
              {t('intro.enter')}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
