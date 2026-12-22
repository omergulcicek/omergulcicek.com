/** A masked field: the digits split into groups around their dash, and the field turns valid. */
export function InputMaskThumbnail() {
  return (
    <g className="input-mask-thumbnail">
      <rect
        x="1"
        y="9"
        width="42"
        height="21"
        rx="6"
        className="tone-paper trace-accent"
        strokeWidth="2.8"
      />
      <g className="left">
        <circle cx="9" cy="19.5" r="2.7" className="tone-dark" />
        <circle cx="16" cy="19.5" r="2.7" className="tone-dark" />
      </g>
      <path d="M20.8 19.5H23.2" className="dash trace-accent" strokeWidth="2.8" />
      <g className="right">
        <circle cx="28" cy="19.5" r="2.7" className="tone-dark" />
        <circle cx="35" cy="19.5" r="2.7" className="tone-dark" />
      </g>
      <circle
        cx="36"
        cy="33"
        r="8.5"
        className="check tone-accent trace-card"
        strokeWidth="2.6"
        paintOrder="stroke"
      />
      <path d="M32.2 33.2L35 36L40 30.5" className="trace-white" strokeWidth="2.8" />
    </g>
  )
}
