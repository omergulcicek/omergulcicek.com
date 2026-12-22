/** `drop-shadow()`: a triangle lifts, and its shadow keeps the triangle's shape. */
export function DropShadowThumbnail() {
  return (
    <g className="drop-shadow-thumbnail">
      <rect x="1" y="1" width="42" height="42" rx="8" className="tone-paper" />
      <path d="M25 14L38 36H12Z" className="shadow" strokeWidth="3" strokeLinejoin="round" />
      <path d="M21 9L34 31H8Z" className="shape" strokeWidth="3" strokeLinejoin="round" />
    </g>
  )
}
