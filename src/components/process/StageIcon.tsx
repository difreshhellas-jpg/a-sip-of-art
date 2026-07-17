type Stage = 'ingredients' | 'roasting' | 'brewing' | 'packaging' | 'artwork' | 'masterpiece'

/** Small looping-friendly SVG vignette per process stage (§4.8). Stroke-based, single-weight. */
export function StageIcon({ stage }: { stage: Stage }) {
  const common = {
    fill: 'none',
    stroke: 'var(--museum-gold-leaf)',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  return (
    <svg viewBox="0 0 40 40" width="24" height="24" aria-hidden="true">
      {stage === 'ingredients' && (
        <>
          <ellipse cx="20" cy="20" rx="7" ry="11" {...common} />
          <path d="M20 9 C 16 15, 16 25, 20 31" {...common} />
        </>
      )}
      {stage === 'roasting' && (
        <>
          <path d="M20 8 C 26 14, 26 20, 20 24 C 14 20, 14 14, 20 8 Z" {...common} />
          <path d="M12 28 H 28 M14 32 H 26" {...common} />
        </>
      )}
      {stage === 'brewing' && (
        <>
          <path d="M12 16 H 28 L 26 30 H 14 Z" {...common} />
          <path d="M28 18 H 32 V 24 H 27" {...common} />
          <path d="M18 10 C 16 12, 20 13, 18 15 M23 10 C 21 12, 25 13, 23 15" {...common} />
        </>
      )}
      {stage === 'packaging' && (
        <>
          <path d="M12 14 H 28 V 32 H 12 Z" {...common} />
          <path d="M12 14 L 20 8 L 28 14 M16 14 V 20 H 24 V 14" {...common} />
        </>
      )}
      {stage === 'artwork' && (
        <>
          <rect x="11" y="11" width="18" height="18" {...common} />
          <circle cx="17" cy="17" r="2.2" {...common} />
          <path d="M12 27 L 18 20 L 22 24 L 27 18 L 28 20" {...common} />
        </>
      )}
      {stage === 'masterpiece' && (
        <>
          <path d="M20 8 L 23 16 L 31 16 L 25 22 L 27 30 L 20 25 L 13 30 L 15 22 L 9 16 L 17 16 Z" {...common} />
        </>
      )}
    </svg>
  )
}
