/** A wall of client logos in every shape: they drift, then center in their cells again. */
export function LogoAlignThumbnail() {
  return (
    <g className="logo-align-thumbnail">
      <rect x="1" y="1" width="20" height="20" rx="4" className="tone-paper" />
      <rect x="23" y="1" width="20" height="20" rx="4" className="tone-paper" />
      <rect x="1" y="23" width="20" height="20" rx="4" className="tone-paper" />
      <rect x="23" y="23" width="20" height="20" rx="4" className="tone-paper" />
      <circle
        cx="11"
        cy="11"
        r="5.5"
        className="part tone-accent"
        style={{ "--level": 0, "--x": "-3px", "--y": "-3px" }}
      />
      <rect
        x="26"
        y="8"
        width="14"
        height="6"
        rx="2"
        className="part tone-second"
        style={{ "--level": 0, "--x": "3px", "--y": "4px" }}
      />
      <rect
        x="8"
        y="26"
        width="6"
        height="14"
        rx="2"
        className="part tone-dark"
        style={{ "--level": 0, "--x": "3px", "--y": "-2px" }}
      />
      <path
        d="M33 27.5L39 38H27Z"
        className="part tone-third"
        style={{ "--level": 0, "--x": "-3px", "--y": "3px" }}
      />
    </g>
  )
}
