/** Reading time: the lines are read again while the clock's hand moves on. */
export function ReadingTimeThumbnail() {
  return (
    <g className="reading-time-thumbnail">
      <rect x="2" y="1" width="30" height="40" rx="4" className="tone-paper" />
      <path d="M9 10.5H25M9 18.5H25M9 26.5H16" className="trace-gray" strokeWidth="3.4" />
      <path d="M9 10.5H25" pathLength="1" className="line trace-accent" strokeWidth="3.4" />
      <path d="M9 18.5H25" pathLength="1" className="line later trace-accent" strokeWidth="3.4" />
      <circle
        cx="32"
        cy="32"
        r="11"
        className="tone-accent trace-card"
        strokeWidth="2.6"
        paintOrder="stroke"
      />
      <path d="M32 32H36.500" className="trace-white" strokeWidth="2.8" />
      <path d="M32 32V25.500" className="hand trace-white" strokeWidth="2.8" />
    </g>
  )
}
