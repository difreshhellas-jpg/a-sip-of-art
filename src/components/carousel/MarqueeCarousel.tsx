import type { CSSProperties } from 'react'
import type { Product } from '../../content'
import { useLang } from '../../i18n/LanguageContext'
import './MarqueeCarousel.css'

interface MarqueeCarouselProps {
  products: Product[]
  photos: Record<string, string>
  onExplore?: (product: Product) => void
  /** Appends one empty "Coming Soon" card to the belt, styled like an unrevealed product. */
  comingSoon?: boolean
}

/**
 * Infinite auto-scrolling card belt that pauses when the pointer is over it — used for
 * the Dalí room only (the other worlds keep their drag carousels). Pure CSS animation,
 * so it costs no JS per frame; reduced-motion turns it into a normal scroller.
 */
export function MarqueeCarousel({ products, photos, onExplore, comingSoon }: MarqueeCarouselProps) {
  const { t, pd, lang } = useLang()
  const totalItems = products.length + (comingSoon ? 1 : 0)

  return (
    <div
      className="marquee"
      style={{ '--items': totalItems } as CSSProperties}
      role="region"
      aria-label="Dalí's Coffee products"
    >
      <div className="marquee__track">
        {products.map((product, i) => (
          <article key={product.id} className="marquee__card" style={{ '--i': i } as CSSProperties}>
            {product.photoKey && photos[product.photoKey] ? (
              <img
                src={photos[product.photoKey]}
                alt={`${product.name} — Dalí's Coffee packaging`}
                loading="lazy"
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
            <button
              type="button"
              className="marquee__cta"
              onClick={() => onExplore?.(product)}
              aria-label={`${t('card.explore')} ${product.name}`}
            >
              {t('card.exploreLower')}
            </button>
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
