/** CSS `corner-shape`: the scooped corners of a box ease toward square ones and back. */
export function CornerShapeThumbnail() {
  return (
    <g className="corner-shape-thumbnail">
      <rect x="1" y="6" width="42" height="32" rx="2" className="tone-accent" />
      <circle cx="1" cy="6" r="9" className="corner tone-card" />
      <circle cx="43" cy="6" r="9" className="corner tone-card" />
      <circle cx="1" cy="38" r="9" className="corner tone-card" />
      <circle cx="43" cy="38" r="9" className="corner tone-card" />
      <path
        d="M18.5 14.5C15.5 14.5 16.5 17 16.5 19.5C16.5 21 15.5 22 14 22C15.500 22 16.5 23 16.5 24.5C16.5 27 15.5 29.5 18.5 29.5M25.5 14.5C28.5 14.5 27.5 17 27.5 19.5C27.500 21 28.5 22 30 22C28.500 22 27.5 23 27.5 24.5C27.500 27 28.5 29.5 25.5 29.5"
        className="trace-white"
        strokeWidth="2.8"
      />
    </g>
  )
}
