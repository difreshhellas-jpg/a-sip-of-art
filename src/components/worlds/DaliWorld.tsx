import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsapSetup'
import { prefersReducedMotion } from '../../lib/motion'
import { worlds, daliProducts } from '../../content'
import { MarqueeCarousel } from '../carousel/MarqueeCarousel'
import { useLang } from '../../i18n/LanguageContext'
import worldBg from '../../assets/dali/world-background-wide.jpg'
import memoryImg from '../../assets/dali/product-memory.jpg'
import reflectionImg from '../../assets/dali/product-reflection.jpg'
import enigmaImg from '../../assets/dali/product-enigma.jpg'
import greekCoffeeImg from '../../assets/dali/product-greek-coffee.jpg'
import metamorfosisImg from '../../assets/dali/product-metamorfosis.jpg'
import './DaliWorld.css'

const def = worlds.dali

const photos: Record<string, string> = {
  memory: memoryImg,
  reflection: reflectionImg,
  enigma: enigmaImg,
  'greek-coffee': greekCoffeeImg,
  metamorfosis: metamorfosisImg,
}

export function DaliWorld() {
  const sectionRef = useRef<HTMLElement>(null)
  const meltRef = useRef<SVGSVGElement>(null)
  const { t } = useLang()

  useEffect(() => {
    const section = sectionRef.current
    const melt = meltRef.current
    if (!section || !melt) return

    const reduced = prefersReducedMotion()

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(melt, { yPercent: -100, autoAlpha: 0 })
      } else {
        gsap.set(melt, { yPercent: 0 })
        gsap.to(melt, {
          yPercent: -115,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 92%',
            end: 'top 20%',
            scrub: 1,
          },
        })

        gsap.to('.dali-world__hand', {
          rotate: '+=35',
          transformOrigin: '50% 90%',
          duration: () => gsap.utils.random(3, 5),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: { each: 0.6, from: 'random' },
        })

        gsap.to('.dali-world__steam', {
          y: -50,
          opacity: 0,
          duration: () => gsap.utils.random(5, 8),
          repeat: -1,
          ease: 'sine.out',
          stagger: { each: 1.4, from: 'random' },
        })

        gsap.to('.dali-world__bean', {
          y: (i) => (i % 2 === 0 ? -10 : 10),
          rotate: 20,
          duration: () => gsap.utils.random(6, 10),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: { each: 0.4, from: 'random' },
        })
      }

      gsap.set('.dali-world__intro', { autoAlpha: 0, y: 30 })
      ScrollTrigger.create({
        trigger: section,
        start: 'top 65%',
        once: true,
        onEnter: () =>
          gsap.to('.dali-world__intro', { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }),
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section id="dali" ref={sectionRef} className="dali-world">
      <div className="dali-world__stage">
        <img className="dali-world__bg" src={worldBg} alt="" />

        <svg className="dali-world__micro" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <line className="dali-world__hand" x1="230" y1="230" x2="230" y2="205" stroke="var(--dali-cream)" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <line className="dali-world__hand" x1="1300" y1="290" x2="1300" y2="260" stroke="var(--dali-cream)" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <line className="dali-world__hand" x1="1070" y1="160" x2="1070" y2="142" stroke="var(--dali-cream)" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

          <ellipse className="dali-world__steam" cx="1330" cy="640" rx="10" ry="30" fill="var(--dali-cream)" opacity="0.28" />
          <ellipse className="dali-world__steam" cx="1350" cy="630" rx="8" ry="24" fill="var(--dali-cream)" opacity="0.2" />

          {[
            [220, 700], [340, 690], [460, 705], [580, 685], [700, 700], [820, 690], [940, 705], [1060, 685],
          ].map(([x, y], i) => (
            <circle key={i} className="dali-world__bean" cx={x} cy={y} r="4" fill="var(--dali-brown-deep)" opacity="0.5" />
          ))}
        </svg>

        <svg ref={meltRef} className="dali-world__melt" viewBox="0 0 1600 160" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0,0 L1600,0 L1600,50 C1540,110 1480,20 1420,90 C1360,150 1300,30 1240,80 C1180,140 1120,10 1060,70 C1000,140 940,20 880,90 C820,150 760,20 700,80 C640,140 580,10 520,70 C460,140 400,20 340,90 C280,150 220,20 160,80 C100,140 40,20 0,60 Z"
            fill="var(--museum-black)"
          />
        </svg>

        <div className="dali-world__intro">
          <p className="dali-world__eyebrow">{t('dali.movement')}</p>
          <h2 className="dali-world__title">{def.name}</h2>
          <p className="dali-world__tagline">{t('dali.tagline')}</p>
          <a
            className="world-catalog-link world-catalog-link--dali"
            href="/catalog/dali.html"
            target="_blank"
            rel="noopener"
          >
            {t('catalog.see')}
          </a>
        </div>
      </div>

      <div className="dali-world__carousel">
        <MarqueeCarousel products={daliProducts} photos={photos} comingSoon />
      </div>
    </section>
  )
}
