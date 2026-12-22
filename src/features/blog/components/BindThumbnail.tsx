/** `bind()`: a function and its `this` come apart and lock together again. */
export function BindThumbnail() {
  return (
    <g className="bind-thumbnail">
      <g transform="rotate(-38 22 22)">
        <path
          d="M18 13H8.500A9 9 0 0 0 8.5 31H18"
          className="left trace-accent"
          strokeWidth="5.4"
        />
        <path
          d="M26 13H35.500A9 9 0 0 1 35.5 31H26"
          className="right trace-second"
          strokeWidth="5.4"
        />
        <path d="M13.500 22H30.500" className="trace-paper" strokeWidth="5" />
      </g>
    </g>
  )
}
