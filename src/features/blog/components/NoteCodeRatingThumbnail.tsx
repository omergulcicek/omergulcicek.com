const STARS = [7.6, 22, 36.4]

/** A window of code that earned its stars. */
export function NoteCodeRatingThumbnail() {
  return (
    <g className="note-code-rating-thumbnail">
      <rect x="1" y="-1" width="42" height="28" rx="4.5" className="window" />
      <path d="M1 5.5V3.5A4.5 4.5 0 0 1 5.5 -1H38.5A4.5 4.5 0 0 1 43 3.5V5.5Z" className="bar" />
      <path d="M15.6 12L11.6 16L15.6 20M23.8 11L20.2 21M28.4 12L32.4 16L28.4 20" className="code" />
      {STARS.map((x, index) => (
        <g key={x} transform={`translate(${x} 38)`}>
          <path
            d="M0 -6.2L1.9 -2.2L6.2 -1.7L3 1.2L3.8 5.5L0 3.4L-3.8 5.5L-3 1.2L-6.2 -1.7L-1.9 -2.2Z"
            className="star"
            style={{ "--level": index }}
          />
        </g>
      ))}
    </g>
  )
}
