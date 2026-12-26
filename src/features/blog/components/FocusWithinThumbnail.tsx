/** `:focus` rings the field and `:focus-within` its form: one ring grows from one to the other. */
export function FocusWithinThumbnail() {
  return (
    <g className="focus-within-thumbnail">
      <rect x="6" y="6" width="32" height="32" rx="4" className="tone-paper" />
      <rect x="11" y="11.5" width="22" height="8" rx="2" className="tone-gray" />
      <path d="M13 29H21" className="trace-ink" strokeWidth="5" />
      <rect
        x="1.5"
        y="1.5"
        width="41"
        height="41"
        rx="8"
        vectorEffect="non-scaling-stroke"
        className="trace-accent ring"
        strokeWidth="2.2"
      />
    </g>
  )
}
