import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsapSetup'
import { prefersReducedMotion } from './motion'

let lenis: Lenis | null = null
let started = false

/** App-wide Lenis singleton, driven by GSAP's ticker so it stays in lockstep with ScrollTrigger. */
export function getLenis(): Lenis | null {
  if (prefersReducedMotion()) return null
  if (lenis) return lenis

  lenis = new Lenis({ autoRaf: false, duration: 1.15 })
  lenis.on('scroll', ScrollTrigger.update)

  if (!started) {
    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)
    started = true
  }

  return lenis
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const l = getLenis()
  if (l) {
    l.scrollTo(el, { offset: 0 })
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
}
