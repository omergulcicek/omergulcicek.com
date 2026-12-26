/** Two font files: a small one for "a" and a much larger one for "ğ". */
export function GoogleFontsThumbnail() {
  return (
    <g className="google-fonts-thumbnail">
      <g className="part" style={{ "--level": 1, "--x": "-3px" }}>
        <path
          d="M3 20H13L19 26V41A3 3 0 0 1 16 44H3A3 3 0 0 1 0 41V23A3 3 0 0 1 3 20Z"
          className="tone-paper trace-card"
          strokeWidth="2.4"
          paintOrder="stroke"
        />
        <path d="M13 20V26H19Z" className="fold" />
        <text x="9.5" y="38.5" className="tone-ink" fontSize="14">
          a
        </text>
      </g>
      <g className="part" style={{ "--level": 0, "--y": "-3px" }}>
        <path
          d="M18 0H35L44 9V41A3 3 0 0 1 41 44H18A3 3 0 0 1 15 41V3A3 3 0 0 1 18 0Z"
          className="tone-accent trace-card"
          strokeWidth="2.4"
          paintOrder="stroke"
        />
        <path d="M35 0V9H44Z" className="fold" />
        <text x="29.5" y="32" className="tone-white" fontSize="27">
          ğ
        </text>
      </g>
    </g>
  )
}
