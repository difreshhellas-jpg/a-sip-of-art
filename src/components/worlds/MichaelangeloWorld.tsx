import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsapSetup'
import { prefersReducedMotion } from '../../lib/motion'
import { worlds, michaelProducts } from '../../content'
import type { Product } from '../../content'
import { ProductCarousel } from '../carousel/ProductCarousel'
import { PedestalMedia } from '../carousel/PedestalMedia'
import { useLang } from '../../i18n/LanguageContext'
import worldBg from '../../assets/michaelangelo/world-background-wide.jpg'
import marbleTexture from '../../assets/michaelangelo/texture-marble-gold-veining.jpg'
import coldClassic from '../../assets/michaelangelo/product-cold-classic.jpg'
import coldWhite from '../../assets/michaelangelo/product-cold-white.jpg'
import coldWhiteMango from '../../assets/michaelangelo/product-cold-white-mango.jpg'
import hotStrawberry from '../../assets/michaelangelo/product-hot-strawberry.jpg'
import hotClassic from '../../assets/michaelangelo/product-hot-classic.jpg'
import hotWhiteButter from '../../assets/michaelangelo/product-hot-white-butter.jpg'
import hotHazelnut from '../../assets/michaelangelo/product-hot-hazelnut.jpg'
import hotCaramel from '../../assets/michaelangelo/product-hot-caramel.jpg'
import hotBueno from '../../assets/michaelangelo/product-hot-bueno.jpg'
import './MichaelangeloWorld.css'

const def = worlds.michaelangelo

const photos: Record<string, { src: string; alt: string }> = {
  'cold-classic': { src: coldClassic, alt: 'Cold classic drinking chocolate over ice' },
  'cold-white': { src: coldWhite, alt: 'Cold white drinking chocolate' },
  'cold-strawberry': { src: hotStrawberry, alt: 'Cold strawberry drinking chocolate' },
  'cold-white-mango': { src: coldWhiteMango, alt: 'Cold white mango drinking chocolate' },
  'hot-classic': { src: hotClassic, alt: 'Hot classic drinking chocolate' },
  'hot-white-butter': { src: hotWhiteButter, alt: 'Hot white butter drinking chocolate' },
  'hot-hazelnut': { src: hotHazelnut, alt: 'Hot hazelnut drinking chocolate' },
  'hot-caramel': { src: hotCaramel, alt: 'Hot caramel & Himalayan salt drinking chocolate' },
  'hot-bueno': { src: hotBueno, alt: 'Hot Bueno drinking chocolate' },
  'hot-strawberry': { src: hotStrawberry, alt: 'Hot strawberry drinking chocolate' },
}

export function MichaelangeloWorld() {
  const sectionRef = useRef<HTMLElement>(null)
  const carveRef = useRef<HTMLDivElement>(null)
  const { t } = useLang()

  useEffect(() => {
    const section = sectionRef.current
    const carve = carveRef.current
    if (!section || !carve) return
    const reduced = prefersReducedMotion()

    const ctx = gsap.context(() => {
      // Carve / marble-block reveal transition (§4.3 into Michaelangelo).
      if (reduced) {
        gsap.set(carve, { clipPath: 'inset(100% 0 0 0)' })
      } else {
        gsap.set(carve, { clipPath: 'inset(0% 0 0 0)' })
        gsap.to(carve, {
          clipPath: 'inset(100% 0 0 0)',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 95%',
            end: 'top 20%',
            scrub: 1,
          },
        })

        // Slow drifting gold dust + light shaft shimmer.
        gsap.to('.michael-world__dust', {
          y: -40,
          opacity: 0,
          duration: () => gsap.utils.random(6, 10),
          repeat: -1,
          ease: 'sine.out',
          stagger: { each: 0.8, from: 'random' },
        })
        gsap.to('.michael-world__shaft', {
          opacity: 0.5,
          duration: 5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }

      gsap.set('.michael-world__intro', { autoAlpha: 0, y: 30 })
      ScrollTrigger.create({
        trigger: section,
        start: 'top 60%',
        once: true,
        onEnter: () =>
          gsap.to('.michael-world__intro', { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out' }),
      })
    }, section)

    return () => ctx.revert()
  }, [])

  function renderMedia(product: Product) {
    const photo = product.photoKey ? photos[product.photoKey] : undefined
    return (
      <PedestalMedia>
        {photo ? <img src={photo.src} alt={`${product.name} — ${photo.alt}`} loading="lazy" /> : null}
      </PedestalMedia>
    )
  }

  return (
    <section id="michaelangelo" ref={sectionRef} className="michael-world">
      <div className="michael-world__stage">
        <img className="michael-world__bg" src={worldBg} alt="" />

        <svg className="michael-world__micro" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <polygon className="michael-world__shaft" points="180,0 520,0 380,900 60,900" fill="var(--michael-gold)" opacity="0.14" />
          {Array.from({ length: 14 }, (_, i) => (
            <circle
              key={i}
              className="michael-world__dust"
              cx={120 + i * 46}
              cy={420 + (i % 4) * 90}
              r={i % 3 === 0 ? 2.5 : 1.6}
              fill="var(--michael-gold)"
              opacity="0.5"
            />
          ))}
        </svg>

        {/* Marble block that recedes on scroll, revealing the hall (carve transition). */}
        <div
          ref={carveRef}
          className="michael-world__carve"
          style={{ backgroundImage: `url(${marbleTexture})` }}
          aria-hidden="true"
        />

        <div className="michael-world__intro">
          <p className="michael-world__eyebrow">{t('michael.movement')}</p>
          <h2 className="michael-world__title">{def.name}</h2>
          <p className="michael-world__tagline">{t('michael.tagline')}</p>
          <a
            className="world-catalog-link world-catalog-link--michaelangelo"
            href="/catalog/michaelangelo.html"
            target="_blank"
            rel="noopener"
          >
            {t('catalog.see')}
          </a>
        </div>
      </div>

      <div
        className="michael-world__carousel"
        style={{ backgroundImage: `linear-gradient(180deg, rgba(11,7,2,0.82), rgba(11,7,2,0.92)), url(${marbleTexture})` }}
      >
        <ProductCarousel
          world="michaelangelo"
          products={michaelProducts}
          hue={38}
          saturation={55}
          renderMedia={renderMedia}
          onExplore={() => {}}
        />
      </div>
    </section>
  )
}
