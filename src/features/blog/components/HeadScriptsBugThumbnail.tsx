/** A bug between the brackets of a tag. */
export function HeadScriptsBugThumbnail() {
  return (
    <g className="head-scripts-bug-thumbnail">
      <g className="part" style={{ "--level": 1, "--x": "-2.5px" }}>
        <path d="M7 13.5L-.5 22L7 30.5" className="trace-paper" strokeWidth="4" />
      </g>
      <g className="part" style={{ "--level": 1, "--x": "2.5px" }}>
        <path d="M37 13.5L44.5 22L37 30.5" className="trace-paper" strokeWidth="4" />
      </g>
      <g className="part" style={{ "--level": 0, "--y": "-4px", "--tilt": "10deg" }}>
        <path
          d="M15.5 15L11.8 11.8M28.5 15L32.2 11.8M14 22.5H9.5M30 22.5H34.5M15.5 30L11.8 33.5M28.5 30L32.2 33.5"
          className="trace-gray"
          strokeWidth="2.2"
        />
        <path d="M17 13A5 5 0 0 1 27 13Z" className="tone-gray" />
        <path
          d="M22 13.5C27.5 13.5 30 18 30 23.5S27 34 22 34S14 29 14 23.5S16.5 13.5 22 13.5Z"
          className="tone-accent"
        />
        <path d="M22 14V33.5" className="trace-card" strokeWidth="1.8" />
        <circle cx="18.3" cy="21" r="1.5" className="tone-card" />
        <circle cx="25.7" cy="21" r="1.5" className="tone-card" />
        <circle cx="18.5" cy="27.5" r="1.5" className="tone-card" />
        <circle cx="25.5" cy="27.5" r="1.5" className="tone-card" />
      </g>
    </g>
  )
}
