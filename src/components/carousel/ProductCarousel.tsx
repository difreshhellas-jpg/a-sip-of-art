import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import { gsap, ScrollTrigger } from '../../lib/gsapSetup'
import { prefersReducedMotion } from '../../lib/motion'
import { GlowCard } from '../ui/spotlight-card'
import { CarouselArrow } from './CarouselArrow'
import type { WorldId, Product } from '../../content'
import { useLang } from '../../i18n/LanguageContext'
import './ProductCarousel.css'

gsap.registerPlugin(Draggable, InertiaPlugin)

interface ProductCarouselProps {
  world: WorldId
  products: Product[]
  hue: number
  saturation?: number
  renderMedia: (product: Product) => ReactNode
  onExplore?: (product: Product) => void
  /** Fixed per-card rotation in degrees (Teacasso's tilted salon-wall arrangement, §4.5). */
  cardTilt?: (index: number) => number
}

export function ProductCarousel({
  world,
  products,
  hue,
  saturation,
  renderMedia,
  onExplore,
  cardTilt,
}: ProductCarouselProps) {
  const { t, pd } = useLang()
  const sectionRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const draggableRef = useRef<Draggable | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!section || !viewport || !track) return

    const reduced = prefersReducedMotion()

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.product-card', track)

      if (cardTilt) {
        cards.forEach((card, i) => gsap.set(card, { rotation: cardTilt(i) }))
      }

      if (reduced) {
        gsap.set(cards, { autoAlpha: 1, y: 0 })
      } else {
        gsap.set(cards, { autoAlpha: 0, y: 40 })
        ScrollTrigger.create({
          trigger: section,
          start: 'top 78%',
          once: true,
          onEnter: () => {
            gsap.to(cards, {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.1,
              ease: 'power2.out',
              onComplete: () => {
                cards.forEach((card, i) => {
                  gsap.to(card, {
                    y: '+=9',
                    duration: gsap.utils.random(2.6, 3.8),
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                    delay: i * 0.18,
                  })
                })
              },
            })
          },
        })
      }

      const maxScroll = () => Math.max(0, track.scrollWidth - viewport.clientWidth)

      const draggable = Draggable.create(track, {
        type: 'x',
        bounds: { minX: -maxScroll(), maxX: 0 },
        inertia: !reduced,
        edgeResistance: 0.7,
        dragClickables: true,
      })[0]
      draggableRef.current = draggable

      const ro = new ResizeObserver(() => {
        draggable.applyBounds({ minX: -maxScroll(), maxX: 0 })
      })
      ro.observe(viewport)

      return () => ro.disconnect()
    }, section)

    return () => ctx.revert()
  }, [products])

  function nudge(dir: 1 | -1) {
    const track = trackRef.current
    const viewport = viewportRef.current
    const draggable = draggableRef.current
    if (!track || !viewport || !draggable) return

    const firstCard = track.querySelector<HTMLElement>('.product-card')
    const step = (firstCard?.clientWidth ?? 280) + 24
    const current = (gsap.getProperty(track, 'x') as number) || 0
    const max = Math.max(0, track.scrollWidth - viewport.clientWidth)
    const next = gsap.utils.clamp(-max, 0, current - dir * step)

    gsap.to(track, { x: next, duration: 0.55, ease: 'power2.out', onUpdate: () => draggable.update() })
  }

  return (
    <div className={`product-carousel product-carousel--${world}`} ref={sectionRef}>
      <div className="product-carousel__viewport" ref={viewportRef}>
        <div className="product-carousel__track" ref={trackRef}>
          {products.map((product) => (
            <GlowCard key={product.id} hue={hue} saturation={saturation} className="product-card">
              <div className="product-card__media">{renderMedia(product)}</div>
              <div className="product-card__body">
                {product.tagline && <p className="product-card__tagline">{product.tagline}</p>}
                {product.temp && (
                  <span className={`product-card__temp product-card__temp--${product.temp}`}>
                    {product.temp === 'hot' ? t('temp.hot') : t('temp.cold')}
                  </span>
                )}
                <h3 className="product-card__name">{product.name}</h3>
                <p className="product-card__desc">{pd(product.id, product.description)}</p>
                <button
                  type="button"
                  className="product-card__cta"
                  onClick={() => onExplore?.(product)}
                  aria-label={`${t('card.explore')} ${product.name}`}
                >
                  {t('card.explore')}
                </button>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
      <div className="product-carousel__controls">
        <button
          type="button"
          className="product-carousel__arrow"
          onClick={() => nudge(-1)}
          aria-label="Previous products"
        >
          <CarouselArrow world={world} direction="prev" />
        </button>
        <button
          type="button"
          className="product-carousel__arrow"
          onClick={() => nudge(1)}
          aria-label="Next products"
        >
          <CarouselArrow world={world} direction="next" />
        </button>
      </div>
    </div>
  )
}
