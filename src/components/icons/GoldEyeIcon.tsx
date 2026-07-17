interface GoldEyeIconProps {
  className?: string
  glow?: boolean
}

/**
 * Hand-authored SVG of Teacasso's gold sunburst-eye emblem, used site-wide as
 * the wayfinding mark (see brief §3.3 / §5) — not confined to the Teacasso room.
 */
export function GoldEyeIcon({ className, glow = false }: GoldEyeIconProps) {
  const rays = Array.from({ length: 16 }, (_, i) => i * 22.5)

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Museum wayfinding mark"
    >
      {glow && (
        <circle cx="50" cy="50" r="34" fill="var(--museum-gold-leaf)" opacity="0.25" filter="blur(6px)" />
      )}
      <g stroke="var(--museum-gold-leaf)" strokeWidth="1.5" opacity="0.85">
        {rays.map((deg) => (
          <path
            key={deg}
            d="M50 26 L52.6 8 L47.4 8 Z"
            fill="var(--museum-gold-leaf)"
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
      </g>
      <circle cx="50" cy="50" r="24" fill="none" stroke="var(--museum-gold-leaf)" strokeWidth="1.5" />
      <path
        d="M26 50 Q50 30 74 50 Q50 70 26 50 Z"
        fill="none"
        stroke="var(--museum-gold-leaf)"
        strokeWidth="1.5"
      />
      <circle cx="50" cy="50" r="9" fill="var(--museum-gold-leaf)" />
      <rect x="47.5" y="55" width="5" height="9" fill="var(--museum-gold-leaf)" />
      <circle cx="50" cy="48" r="3" fill="var(--museum-black)" />
    </svg>
  )
}
