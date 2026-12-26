/** An AI with problems: one eye is out, the antenna is bent and the mouth is a wobbly line. */
export function BrokenRobotThumbnail() {
  return (
    <g transform="matrix(0.88 0 0 0.88 2.64 3.08)">
      <g className="broken-robot-thumbnail">
        <g className="head">
          <g transform="rotate(-6 22 24)">
            <g className="antenna">
              <path d="M21 10L23.5 3.5L30 1.5" className="trace-gray" strokeWidth="2.6" />
              <circle cx="31" cy="1.5" r="3.2" className="tone-second" />
            </g>
            <rect x="-2.5" y="19" width="49" height="12" rx="3" className="tone-gray" />
            <rect
              x="1.5"
              y="8.5"
              width="41"
              height="35"
              rx="9"
              className="tone-accent trace-card"
              strokeWidth="2.4"
              paintOrder="stroke"
            />
            <rect x="6" y="13" width="32" height="26" rx="5.5" className="tone-dark" />
            <path d="M10.5 18L17.5 25M17.5 18L10.5 25" className="trace-second" strokeWidth="3.2" />
            <circle cx="29.5" cy="21.5" r="4.4" className="eye tone-white" />
            <path
              d="M11.5 33L15.7 30.5L20 33.5L24 30.5L28.2 33.5L32.5 31"
              className="trace-white"
              strokeWidth="2.4"
            />
          </g>
        </g>
      </g>
    </g>
  )
}
