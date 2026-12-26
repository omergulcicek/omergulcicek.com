/** Lazy images: the window moves down, and the picture it reaches gets its color. */
export function LazyImageThumbnail() {
  return (
    <g className="lazy-image-thumbnail">
      <rect x="7" y="4" width="30" height="16" rx="2.5" className="tone-accent" />
      <path d="M9 19L17 10L22 15L27 8L35 19Z" className="tone-paper" />
      <rect x="7" y="27" width="30" height="16" rx="2.5" className="tone-ink" />
      <path d="M9 42L17 33L22 38L27 31L35 42Z" className="tone-gray" />
      <g className="loaded">
        <rect x="7" y="27" width="30" height="16" rx="2.5" className="tone-second" />
        <path d="M9 42L17 33L22 38L27 31L35 42Z" className="tone-paper" />
      </g>
      <rect
        x="1.5"
        y="0"
        width="41"
        height="24"
        rx="5"
        className="window trace-paper"
        strokeWidth="2.8"
      />
    </g>
  )
}
