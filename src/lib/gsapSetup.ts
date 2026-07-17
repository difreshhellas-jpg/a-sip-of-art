import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CSSPlugin } from 'gsap/CSSPlugin'

// CSSPlugin handles opacity/color/etc. It normally self-registers, but under this
// project's rolldown build it can be tree-shaken out — which silently drops opacity
// writes while transforms still work. Register it explicitly to keep autoAlpha reliable.
gsap.registerPlugin(ScrollTrigger, CSSPlugin)

export { gsap, ScrollTrigger }
