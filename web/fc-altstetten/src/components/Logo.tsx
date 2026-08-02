type LogoProps = {
  className?: string
  title?: string
}

/**
 * Crest inspired by FC Altstetten's green/white identity (est. 1919).
 * Drawn as a component, not a raster asset, so it stays crisp at any size
 * and can pick up the hero glow/animation.
 */
export function Logo({ className, title = 'FC Altstetten' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 200 220"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="crest-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2fb861" />
          <stop offset="55%" stopColor="#157a41" />
          <stop offset="100%" stopColor="#062712" />
        </linearGradient>
        <linearGradient id="crest-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f0fbf3" />
          <stop offset="100%" stopColor="#9be9b1" />
        </linearGradient>
        <filter id="crest-shadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#031409" floodOpacity="0.55" />
        </filter>
      </defs>

      <g filter="url(#crest-shadow)">
        <path
          d="M100 6 186 36V104C186 148 156 182 100 208 44 182 14 148 14 104V36Z"
          fill="url(#crest-fill)"
          stroke="url(#crest-edge)"
          strokeWidth="4"
        />
        <path
          d="M100 20 172 45V103C172 141 147 170 100 192 53 170 28 141 28 103V45Z"
          fill="none"
          stroke="#f0fbf3"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />

        {/* stitched football pitch motif */}
        <g opacity="0.9">
          <line x1="100" y1="120" x2="100" y2="176" stroke="#f0fbf3" strokeOpacity="0.3" strokeWidth="2" />
          <circle cx="100" cy="140" r="16" fill="none" stroke="#f0fbf3" strokeOpacity="0.3" strokeWidth="2" />
        </g>

        <text
          x="100"
          y="88"
          textAnchor="middle"
          fontFamily="'Space Grotesk', sans-serif"
          fontWeight="700"
          fontSize="58"
          fill="#f6fff9"
        >
          A
        </text>
        <text
          x="100"
          y="112"
          textAnchor="middle"
          fontFamily="'Space Grotesk', sans-serif"
          fontWeight="600"
          fontSize="14"
          letterSpacing="3"
          fill="#d3f7dd"
        >
          FC
        </text>
        <text
          x="100"
          y="166"
          textAnchor="middle"
          fontFamily="'Inter', sans-serif"
          fontWeight="600"
          fontSize="13"
          letterSpacing="2"
          fill="#c3f04d"
        >
          ALTSTETTEN
        </text>
        <text
          x="100"
          y="184"
          textAnchor="middle"
          fontFamily="'Inter', sans-serif"
          fontWeight="500"
          fontSize="10"
          letterSpacing="3"
          fill="#9be9b1"
        >
          EST. 1919
        </text>
      </g>
    </svg>
  )
}
