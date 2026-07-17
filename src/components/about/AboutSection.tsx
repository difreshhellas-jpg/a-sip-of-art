import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsapSetup'
import { prefersReducedMotion } from '../../lib/motion'
import { ScrollReveal } from '../ui/ScrollReveal'
import { useLang } from '../../i18n/LanguageContext'
import type { DictKey } from '../../i18n/dict'
import daliMuse from '../../assets/dali/muse-illustration.jpg'
import teacassoMuse from '../../assets/teacasso/muse-illustration.jpg'
import michaelMuse from '../../assets/michaelangelo/muse-illustration.jpg'
import daliLogo from '../../assets/shared/logos/dali-coffee-logo.jpg'
import teacassoLogo from '../../assets/shared/logos/teacasso-logo.jpg'
import michaelLogo from '../../assets/shared/logos/michaelangelo-logo.jpg'
import './AboutSection.css'

const muses = [{ world: 'dali' }, { world: 'teacasso' }, { world: 'michaelangelo' }] as const

const logos = [
  { world: 'dali', src: daliLogo, alt: "Dalí's Coffee — The Art of Coffee (master logo)", label: "Dalí's Coffee" },
  { world: 'teacasso', src: teacassoLogo, alt: 'Teacasso — The Art of Tea (master logo)', label: 'Teacasso' },
  { world: 'michaelangelo', src: michaelLogo, alt: 'Michaelangelo — The Art of Chocolat (master logo)', label: 'Michaelangelo' },
] as const

// Centres (0..1 across the section) each muse layer is strongest at, for the mouse crossfade.
const centres = [0.17, 0.5, 0.83]

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const { t } = useLang()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const reduced = prefersReducedMotion()

    const ctx = gsap.context(() => {
      // --- muse dissolve figures ------------------------------------------
      const figures = gsap.utils.toArray<HTMLElement>('.about__muse', section)
      figures.forEach((fig) => {
        const art = fig.querySelector('.about__muse-art')
        const overlay = fig.querySelector('.about__muse-overlay')
        const caption = fig.querySelector('.about__muse-caption')

        if (reduced) {
          gsap.set([art, caption], { autoAlpha: 1, y: 0 })
          gsap.set(overlay, { autoAlpha: 0 })
          return
        }

        gsap.set(art, { autoAlpha: 0.15, y: 40, scale: 0.96 })
        gsap.set(overlay, { autoAlpha: 1 })
        gsap.set(caption, { autoAlpha: 0, y: 20 })

        gsap.timeline({
          scrollTrigger: { trigger: fig, start: 'top 85%', end: 'top 40%', scrub: 1 },
        })
          .to(art, { autoAlpha: 1, y: 0, scale: 1, ease: 'none' }, 0)
          .to(overlay, { autoAlpha: 0, ease: 'none' }, 0)

        ScrollTrigger.create({
          trigger: fig,
          start: 'top 60%',
          once: true,
          onEnter: () => gsap.to(caption, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out' }),
        })
      })

      // --- logos "gallery wall" reveal ------------------------------------
      const logoEls = gsap.utils.toArray<HTMLElement>('.about__logo', section)
      if (reduced) {
        gsap.set(logoEls, { autoAlpha: 1, y: 0 })
      } else {
        gsap.set(logoEls, { autoAlpha: 0, y: 36 })
        ScrollTrigger.create({
          trigger: '.about__logos',
          start: 'top 78%',
          once: true,
          onEnter: () =>
            gsap.to(logoEls, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.16, ease: 'power3.out' }),
        })
      }

      // --- §5.1 mouse-driven muse crossfade + parallax lag ----------------
      const bg = bgRef.current
      if (bg && !reduced) {
        const layers = gsap.utils.toArray<HTMLElement>('.about__bg-layer', bg)
        const setters = layers.map((l) => gsap.quickTo(l, 'opacity', { duration: 0.6, ease: 'power2.out' }))
        const xTo = gsap.quickTo(bg, 'xPercent', { duration: 0.9, ease: 'power2.out' })
        const yTo = gsap.quickTo(bg, 'yPercent', { duration: 0.9, ease: 'power2.out' })

        const onMove = (e: PointerEvent) => {
          const rect = section.getBoundingClientRect()
          const x = gsap.utils.clamp(0, 1, (e.clientX - rect.left) / rect.width)
          const y = gsap.utils.clamp(0, 1, (e.clientY - rect.top) / rect.height)
          // background trails the cursor slightly (parallax lag, not 1:1)
          xTo((x - 0.5) * -4)
          yTo((y - 0.5) * -4)
          const weights = centres.map((c) => Math.exp(-((x - c) ** 2) / (2 * 0.22 ** 2)))
          const max = Math.max(...weights)
          weights.forEach((w, i) => setters[i](0.16 + (w / max) * 0.5))
        }
        section.addEventListener('pointermove', onMove)
        return () => section.removeEventListener('pointermove', onMove)
      }
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="about">
      {/* Mouse-driven muse backdrop (§5.1) — dim, behind content, trails the cursor. */}
      <div className="about__bg" ref={bgRef} aria-hidden="true">
        <div className="about__bg-layer about__bg-layer--dali" style={{ backgroundImage: `url(${daliMuse})` }} />
        <div className="about__bg-layer about__bg-layer--teacasso" style={{ backgroundImage: `url(${teacassoMuse})` }} />
        <div className="about__bg-layer about__bg-layer--michaelangelo" style={{ backgroundImage: `url(${michaelMuse})` }} />
      </div>

      <div className="about__intro">
        <ScrollReveal as="p" className="about__eyebrow">{t('about.eyebrow')}</ScrollReveal>
        <ScrollReveal as="h2" className="about__title" delay={0.08}>
          {t('about.title')}
        </ScrollReveal>
        <ScrollReveal as="p" className="about__lead" delay={0.16}>
          {t('about.lead.main')}
          <em>{t('about.lead.em')}</em>
        </ScrollReveal>
      </div>

      <div className="about__gallery">
        {muses.map((muse) => (
          <figure key={muse.world} className={`about__muse about__muse--${muse.world}`}>
            <div className="about__muse-frame">
              <div className="about__muse-art">
                {muse.world === 'dali' && (
                  <img
                    src={daliMuse}
                    alt="Surrealist collage muse — a moustachioed figure among melting clocks and drawers"
                    loading="lazy"
                  />
                )}
                {muse.world === 'teacasso' && (
                  <img src={teacassoMuse} alt="Cubist muse holding a shard-teacup like a paintbrush" loading="lazy" />
                )}
                {muse.world === 'michaelangelo' && (
                  <img src={michaelMuse} alt="Marble bust dissolving into molten chocolate and gold leaf" loading="lazy" />
                )}
              </div>
              <div className={`about__muse-overlay about__muse-overlay--${muse.world}`} aria-hidden="true">
                {muse.world === 'dali' &&
                  Array.from({ length: 24 }, (_, i) => (
                    <span key={i} className="about__particle" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }} />
                  ))}
              </div>
            </div>
            <figcaption className="about__muse-caption">
              <h3>{t(`about.muse.${muse.world}.name` as DictKey)}</h3>
              <p>{t(`about.muse.${muse.world}.line` as DictKey)}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Closing beat (§4.7): the three master marks, hung as a gallery wall. */}
      <div className="about__logos">
        <ScrollReveal as="p" className="about__logos-lead">{t('about.logos.lead')}</ScrollReveal>
        <ul className="about__logos-wall">
          {logos.map((logo) => (
            <li key={logo.world} className={`about__logo about__logo--${logo.world}`}>
              <span className="about__logo-frame">
                <img src={logo.src} alt={logo.alt} loading="lazy" />
              </span>
              <span className="about__logo-plate">{logo.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
