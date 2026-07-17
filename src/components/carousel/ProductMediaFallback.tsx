import type { WorldId } from '../../content'

interface ProductMediaFallbackProps {
  world: WorldId
  label: string
}

const gradients: Record<WorldId, string> = {
  dali: 'radial-gradient(circle at 30% 30%, var(--dali-teal) 0%, var(--dali-brown-deep) 75%)',
  teacasso: 'radial-gradient(circle at 50% 40%, var(--teacasso-taupe) 0%, var(--teacasso-black) 75%)',
  michaelangelo: 'radial-gradient(circle at 65% 35%, var(--michael-chocolate-mid) 0%, var(--michael-black) 75%)',
}

const fonts: Record<WorldId, string> = {
  dali: 'var(--font-dali)',
  teacasso: 'var(--font-teacasso)',
  michaelangelo: 'var(--font-michael)',
}

const inks: Record<WorldId, string> = {
  dali: 'var(--dali-gold)',
  teacasso: 'var(--teacasso-highlight)',
  michaelangelo: 'var(--michael-gold)',
}

/** No individual product photo exists for every flavor in the asset package — this gives
 * those cards an art-directed monogram treatment instead of a stock/placeholder image. */
export function ProductMediaFallback({ world, label }: ProductMediaFallbackProps) {
  const initial = label.trim().charAt(0).toUpperCase()
  return (
    <div
      className="product-media-fallback"
      style={{ background: gradients[world] }}
      role="img"
      aria-label={label}
    >
      <span className="product-media-fallback__mark" style={{ fontFamily: fonts[world], color: inks[world] }}>
        {initial}
      </span>
    </div>
  )
}
