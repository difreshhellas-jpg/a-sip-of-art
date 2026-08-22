import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import type { Product } from '../../content'
import { useLang } from '../../i18n/LanguageContext'
import { gsap } from '../../lib/gsapSetup'
import { prefersReducedMotion } from '../../lib/motion'
import './MarqueeCarousel.css'

interface MarqueeCarouselProps {
  products: Product[]
  photos: Record<string, string>
  /** Appends one empty "Coming Soon" card to the belt, styled like an unrevealed product. */
  comingSoon?: boolean
}

const MAX_DRAG = 170

/**
 * Infinite auto-scrolling card belt that pauses when the pointer is over it — used for
 * the Dalí room only (the other worlds keep their drag carousels). Pure CSS animation,
 * so it costs no JS per frame; reduced-motion turns it into a normal scroller.
 *
 * Touch/mouse drag: grabbing the belt pauses the per-card animations and lets you peek
 * sideways (clamped); releasing springs it back and resumes the flow — a swipe gesture
 * that stays honest to the ambient-marquee design rather than pretending to be a
 * paginated carousel.
 */
export function MarqueeCarousel({ products, photos, comingSoon }: MarqueeCarouselProps) {
  const { t, pd, lang } = useLang()
  const totalItems = products.length + (comingSoon ? 1 : 0)
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const track = trackRef.current
    if (!root || !track || prefersReducedMotion()) return

    let dragging = false
    let startX = 0

    function onPointerDown(e: PointerEvent) {
      dragging = true
      startX = e.clientX
      gsap.killTweensOf(track)
      root!.classList.add('marquee--dragging')
      track!.setPointerCapture?.(e.pointerId)
    }

    function onPointerMove(e: PointerEvent) {
      if (!dragging) return
      const dx = gsap.utils.clamp(-MAX_DRAG, MAX_DRAG, e.clientX - startX)
      gsap.set(track, { x: dx })
    }

    function endDrag() {
      if (!dragging) return
      dragging = false
      root!.classList.remove('marquee--dragging')
      gsap.to(track, { x: 0, duration: 0.5, ease: 'power3.out' })
    }

    root.addEventListener('pointerdown', onPointerDown)
    root.addEventListener('pointermove', onPointerMove)
    root.addEventListener('pointerup', endDrag)
    root.addEventListener('pointercancel', endDrag)

    return () => {
      root.removeEventListener('pointerdown', onPointerDown)
      root.removeEventListener('pointermove', onPointerMove)
      root.removeEventListener('pointerup', endDrag)
      root.removeEventListener('pointercancel', endDrag)
    }
  }, [])

  return (
    <div
      className="marquee"
      ref={rootRef}
      style={{ '--items': totalItems } as CSSProperties}
      role="region"
      aria-label="Dalí's Coffee products"
      data-lenis-prevent
    >
      <div className="marquee__track" ref={trackRef}>
        {products.map((product, i) => (
          <article key={product.id} className="marquee__card" style={{ '--i': i } as CSSProperties}>
            {product.photoKey && photos[product.photoKey] ? (
              <img
                src={photos[product.photoKey]}
                alt={`${product.name} — Dalí's Coffee packaging`}
                loading="lazy"
                draggable={false}
              />
            ) : (
              <span />
            )}
            <h3 className="marquee__name">{product.name}</h3>
            <div className="marquee__body">
              {product.tagline ? (
                <p className="marquee__tagline">
                  {lang === 'el' ? t('dali.tagline') : product.tagline}
                </p>
              ) : (
                <span />
              )}
              <p className="marquee__desc">{pd(product.id, product.description)}</p>
            </div>
          </article>
        ))}

        {comingSoon && (
          <article
            className="marquee__card marquee__card--soon"
            style={{ '--i': products.length } as CSSProperties}
            aria-label={t('dali.comingSoon')}
          >
            <span className="marquee__soon-mark" aria-hidden="true">✦</span>
            <p className="marquee__soon-label">{t('dali.comingSoon')}</p>
          </article>
        )}
      </div>
    </div>
  )
}
