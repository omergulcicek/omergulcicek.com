/** A robot reads the docs. */
export function LlmsTxtThumbnail() {
  return (
    <g className="llms-txt-thumbnail">
      <path d="M22 1V8" className="trace-gray" strokeWidth="2.4" />
      <circle cx="22" cy="0.5" r="2.5" className="tone-second" />
      <rect x="6" y="12.4" width="32" height="8" rx="2" className="tone-gray" />
      <rect
        x="9"
        y="6"
        width="26"
        height="20"
        rx="5.5"
        className="tone-accent trace-card"
        strokeWidth="2"
        paintOrder="stroke"
      />
      <rect x="12.5" y="10.5" width="19" height="10.5" rx="3" className="tone-dark" />
      <g className="part" style={{ "--level": 0, "--y": "-2px" }}>
        <circle cx="17.5" cy="16" r="2.3" className="tone-accent" />
        <circle cx="26.5" cy="16" r="2.3" className="tone-accent" />
      </g>
      <g className="part" style={{ "--level": 0, "--y": "-3px" }}>
        <path
          d="M22 31C17 28 10 27.5 3 28.5V41.5C10 40.5 17 41 22 44C27 41 34 40.5 41 41.5V28.5C34 27.5 27 28 22 31Z"
          className="tone-paper trace-card"
          strokeWidth="2.4"
          paintOrder="stroke"
        />
        <path
          d="M22 31.5V43M7.5 33.2C11 32.8 14.5 33.2 17.5 34.5M7.5 37.4C11 37 14.5 37.4 17.5 38.7M36.5 33.2C33 32.8 29.5 33.2 26.5 34.5M36.5 37.4C33 37 29.5 37.4 26.5 38.7"
          className="trace-gray"
          strokeWidth="1.7"
        />
      </g>
    </g>
  )
}
