import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { gsap } from '../../lib/gsapSetup'
import { prefersReducedMotion } from '../../lib/motion'
import type { WorldId } from '../../content'
import daliLoop from '../../assets/dali/ambient-loop.mp4'
import teacassoLoop from '../../assets/teacasso/ambient-loop.mp4'
import michaelLoop from '../../assets/michaelangelo/ambient-loop.mp4'

const clips: { world: WorldId; src: string }[] = [
  { world: 'dali', src: daliLoop },
  { world: 'teacasso', src: teacassoLoop },
  { world: 'michaelangelo', src: michaelLoop },
]

// Point across the stage (0..1) where each clip is strongest, matching the frame order.
const centres = [0.17, 0.5, 0.83]

interface HeroVideoBackgroundProps {
  active: boolean
  stageRef: RefObject<HTMLElement | null>
  /** When a muse frame is hovered, the background shows only that world's loop. */
  hoveredWorld: WorldId | null
}

/**
 * The settled hero background: the three ambient short-form loops, full-bleed, crossfading
 * toward whichever world the cursor is nearest with a soft parallax lag (§5.1 pattern applied
 * here). Hovering a muse frame overrides that to isolate a single world's loop, then it
 * returns to the crossfade on leave. Reduced-motion renders nothing.
 */
export function HeroVideoBackground({ active, stageRef, hoveredWorld }: HeroVideoBackgroundProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const settersRef = useRef<((v: number) => void)[]>([])
  const hoveredRef = useRef<WorldId | null>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const root = rootRef.current
    const stage = stageRef.current
    if (!root || !stage || !active) return

    // Layer fade-in is CSS-driven (see the `active` inline style below); just start playback.
    videoRefs.current.forEach((v) => v?.play().catch(() => {}))

    // Pause the loops once the opening scrolls off screen (§7 perf floor).
    const io = new IntersectionObserver(
      ([entry]) => {
        videoRefs.current.forEach((v) => {
          if (!v) return
          if (entry.isIntersecting) v.play().catch(() => {})
          else v.pause()
        })
      },
      { threshold: 0.05 },
    )
    io.observe(root)

    const layers = gsap.utils.toArray<HTMLElement>('.hero-video__layer', root)
    const setters = layers.map((l) => gsap.quickTo(l, 'opacity', { duration: 0.6, ease: 'power2.out' }))
    settersRef.current = setters
    const xTo = gsap.quickTo(root, 'xPercent', { duration: 1, ease: 'power2.out' })
    const yTo = gsap.quickTo(root, 'yPercent', { duration: 1, ease: 'power2.out' })

    function onMove(e: PointerEvent) {
      if (hoveredRef.current) return // a muse is isolated — hover takes precedence
      const rect = stage!.getBoundingClientRect()
      const x = gsap.utils.clamp(0, 1, (e.clientX - rect.left) / rect.width)
      const y = gsap.utils.clamp(0, 1, (e.clientY - rect.top) / rect.height)
      xTo((x - 0.5) * -3)
      yTo((y - 0.5) * -3)
      const weights = centres.map((c) => Math.exp(-((x - c) ** 2) / (2 * 0.24 ** 2)))
      const max = Math.max(...weights)
      weights.forEach((w, i) => setters[i](0.28 + (w / max) * 0.72))
    }

    stage.addEventListener('pointermove', onMove)
    return () => {
      stage.removeEventListener('pointermove', onMove)
      io.disconnect()
    }
  }, [active, stageRef])

  // Isolate the hovered world's loop; on leave, restore the balanced crossfade.
  useEffect(() => {
    hoveredRef.current = hoveredWorld
    const setters = settersRef.current
    if (!setters.length || prefersReducedMotion()) return

    if (hoveredWorld) {
      clips.forEach((clip, i) => {
        const isHovered = clip.world === hoveredWorld
        setters[i](isHovered ? 1 : 0)
        const v = videoRefs.current[i]
        if (!v) return
        if (isHovered) v.play().catch(() => {})
        else v.pause()
      })
    } else {
      // Restore an even baseline and resume playback; pointermove refines from here.
      clips.forEach((_, i) => {
        setters[i](0.4)
        videoRefs.current[i]?.play().catch(() => {})
      })
    }
  }, [hoveredWorld])

  if (prefersReducedMotion()) return null

  return (
    <div
      className="hero-video"
      ref={rootRef}
      aria-hidden="true"
      style={{ opacity: active ? 1 : 0, visibility: active ? 'visible' : 'hidden' }}
    >
      {clips.map((clip, i) => (
        <div key={clip.world} className={`hero-video__layer hero-video__layer--${clip.world}`}>
          <video
            ref={(el) => {
              videoRefs.current[i] = el
            }}
            src={clip.src}
            muted
            loop
            playsInline
            preload="auto"
          />
        </div>
      ))}
      <div className="hero-video__scrim" />
    </div>
  )
}
