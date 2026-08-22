import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsapSetup'
import { prefersReducedMotion } from '../../lib/motion'
import { worlds, teacassoProducts } from '../../content'
import type { Product } from '../../content'
import { ProductCarousel } from '../carousel/ProductCarousel'
import { ProductMediaFallback } from '../carousel/ProductMediaFallback'
import { ShatterImage } from '../carousel/ShatterImage'
import { GoldEyeIcon } from '../icons/GoldEyeIcon'
import { TeacassoSummerSection } from './TeacassoSummerSection'
import { useLang } from '../../i18n/LanguageContext'
import worldBg from '../../assets/teacasso/world-background-wide.jpg'
import peach from '../../assets/teacasso/product-peach.jpg'
import lemon from '../../assets/teacasso/product-lemon.jpg'
import mint from '../../assets/teacasso/product-mint.jpg'
import wildberries from '../../assets/teacasso/product-wildberries.jpg'
import angelsKiss from '../../assets/teacasso/product-angels-kiss.jpg'
import strongCranberry from '../../assets/teacasso/product-strong-cranberry.jpg'
import nineTreasures from '../../assets/teacasso/product-9-treasures-of-china.jpg'
import mediterraneo from '../../assets/teacasso/product-mediterraneo.jpg'
import ohMyGold from '../../assets/teacasso/product-oh-my-gold.jpg'
import rooibosMangoPapaya from '../../assets/teacasso/product-rooibos-mango-papaya.jpg'
import chamoMilo from '../../assets/teacasso/product-chamo-milo.jpg'
import matchaIceCream from '../../assets/teacasso/product-matcha-ice-cream.jpg'
import './TeacassoWorld.css'

const def = worlds.teacasso

const photos: Record<string, string> = {
  peach,
  lemon,
  mint,
  wildberries,
  'angels-kiss': angelsKiss,
  'strong-cranberry': strongCranberry,
  'nine-treasures': nineTreasures,
  mediterraneo,
  'oh-my-gold': ohMyGold,
  'rooibos-mango-papaya': rooibosMangoPapaya,
  'chamo-milo': chamoMilo,
  'matcha-ice-cream': matchaIceCream,
}

const photoAlt: Record<string, string> = {
  peach: 'Peach iced tea',
  lemon: 'Lemon iced tea',
  mint: 'Mint iced tea',
  wildberries: 'Wildberries iced tea',
  'angels-kiss': "Angel's Kiss hot tea",
  'strong-cranberry': 'Strong Cranberry hot tea',
  'nine-treasures': '9 Treasures of China loose-leaf tea packaging',
  mediterraneo: 'Mediterraneo mountain tea',
  'oh-my-gold': 'Oh! My Gold! tea with edible gold',
  'rooibos-mango-papaya': 'Rooibos Mango Papaya tea',
  'chamo-milo': 'Chamo-milo chamomile apple tea',
  'matcha-ice-cream': 'Matcha Ice Cream tea',
}

// Fixed, non-uniform tilts for the salon-wall arrangement.
const tilts = [-3.5, 2.5, -1.5, 3, -2.5, 1.5, -3, 2, -1, 3.5, -2]

export function TeacassoWorld() {
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLang()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const reduced = prefersReducedMotion()

    const ctx = gsap.context(() => {
      // Geometric shatter transition revealing the room (§4.3 into Teacasso).
      const shards = gsap.utils.toArray<SVGElement>('.teacasso-world__shard')
      if (reduced) {
        gsap.set(shards, { autoAlpha: 0 })
      } else {
        gsap.set(shards, { transformOrigin: '50% 50%' })
        gsap.to(shards, {
          y: (i) => (i % 2 === 0 ? -240 : -180),
          rotation: (i) => (i % 2 === 0 ? -35 : 30),
          autoAlpha: 0,
          ease: 'none',
          stagger: { each: 0.04, from: 'edges' },
          scrollTrigger: {
            trigger: section,
            start: 'top 95%',
            end: 'top 25%',
            scrub: 1,
          },
        })

        // Drifting low fog + subtly shifting bust shadows.
        gsap.to('.teacasso-world__fog', {
          xPercent: (i) => (i % 2 === 0 ? 8 : -8),
          duration: () => gsap.utils.random(16, 22),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: { each: 2, from: 'random' },
        })
        gsap.to('.teacasso-world__shadow', {
          scaleX: 1.15,
          opacity: 0.5,
          transformOrigin: 'bottom center',
          duration: () => gsap.utils.random(6, 9),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: { each: 1.2, from: 'random' },
        })
        gsap.to('.teacasso-world__eye', {
          opacity: 0.65,
          duration: 3.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }

      gsap.set('.teacasso-world__intro', { autoAlpha: 0, y: 30 })
      ScrollTrigger.create({
        trigger: section,
        start: 'top 60%',
        once: true,
        onEnter: () =>
          gsap.to('.teacasso-world__intro', { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }),
      })
    }, section)

    return () => ctx.revert()
  }, [])

  function renderMedia(product: Product) {
    const media = product.photoKey ? (
      <img src={photos[product.photoKey]} alt={photoAlt[product.photoKey]} loading="lazy" />
    ) : (
      <ProductMediaFallback world="teacasso" label={product.name} />
    )
    return <ShatterImage>{media}</ShatterImage>
  }

  return (
    <section id="teacasso" ref={sectionRef} className="teacasso-world">
      <div className="teacasso-world__stage">
        <img className="teacasso-world__bg" src={worldBg} alt="" />

        <svg className="teacasso-world__micro" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <ellipse className="teacasso-world__shadow" cx="300" cy="760" rx="150" ry="24" fill="#000" opacity="0.35" />
          <ellipse className="teacasso-world__shadow" cx="800" cy="800" rx="220" ry="30" fill="#000" opacity="0.35" />
          <ellipse className="teacasso-world__shadow" cx="1300" cy="760" rx="150" ry="24" fill="#000" opacity="0.35" />

          <ellipse className="teacasso-world__fog" cx="500" cy="820" rx="360" ry="70" fill="var(--teacasso-highlight)" opacity="0.06" />
          <ellipse className="teacasso-world__fog" cx="1100" cy="850" rx="400" ry="60" fill="var(--teacasso-highlight)" opacity="0.05" />
        </svg>

        <div className="teacasso-world__eye" aria-hidden="true">
          <GoldEyeIcon glow />
        </div>

        <svg className="teacasso-world__shatter" viewBox="0 0 1600 260" preserveAspectRatio="none" aria-hidden="true">
          {[
            '0,0 200,0 120,260 0,180',
            '200,0 400,0 320,190 120,260',
            '400,0 620,0 560,240 320,190',
            '620,0 820,0 760,170 560,240',
            '820,0 1040,0 980,250 760,170',
            '1040,0 1240,0 1180,190 980,250',
            '1240,0 1460,0 1400,240 1180,190',
            '1460,0 1600,0 1600,180 1400,240',
          ].map((pts, i) => (
            <polygon key={i} className="teacasso-world__shard" points={pts} fill="var(--teacasso-black)" />
          ))}
        </svg>

        <div className="teacasso-world__intro">
          <p className="teacasso-world__eyebrow">{t('teacasso.eyebrow')}</p>
          <h2 className="teacasso-world__title">{def.name}</h2>
          <p className="teacasso-world__tagline">{t('teacasso.tagline')}</p>
          <a
            className="world-catalog-link world-catalog-link--teacasso"
            href="/catalog/teacasso.html"
            target="_blank"
            rel="noopener"
          >
            {t('catalog.see')}
          </a>
        </div>
      </div>

      <div className="teacasso-world__carousel">
        <ProductCarousel
          world="teacasso"
          products={teacassoProducts}
          hue={40}
          saturation={26}
          cardTilt={(i) => tilts[i % tilts.length]}
          renderMedia={renderMedia}
        />
      </div>

      <TeacassoSummerSection />
    </section>
  )
}
