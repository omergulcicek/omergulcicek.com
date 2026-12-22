/** A stopwatch around an id selector: one press, and the ring is timed again. */
export function SelectorSpeedThumbnail() {
  return (
    <g className="selector-speed-thumbnail">
      <g className="button">
        <path d="M22 2V8M17 2H27" className="trace-paper" strokeWidth="3.6" />
      </g>
      <circle cx="22" cy="26" r="17" className="tone-dark trace-ink" strokeWidth="4" />
      <path
        d="M22 9A17 17 0 1 1 21.9 9"
        pathLength="1"
        className="trace-accent ring"
        strokeWidth="4"
      />
      <path
        d="M20.500 18L18 34M27 18L24.500 34M15 23H30M14.300 29H29.300"
        className="trace-paper"
        strokeWidth="2.6"
      />
    </g>
  )
}
