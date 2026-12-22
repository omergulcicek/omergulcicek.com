/** Two courses of stones, laid like a wall. */
const COURSES = [
  {
    y: 37.6,
    stones: [
      [0, 13.5],
      [15.25, 13.5],
      [30.5, 13.5]
    ]
  },
  {
    y: 29.6,
    stones: [
      [0, 6],
      [7.75, 13.5],
      [23, 13.5],
      [38.25, 5.75]
    ]
  }
] as const

/** The first output, a shop's bag, on top of the foundation that carries it. */
export function FoundationThumbnail() {
  return (
    <g className="foundation-thumbnail">
      {COURSES.map(({ y, stones }, level) => (
        <g key={y} className="part course" style={{ "--level": level }}>
          {stones.map(([x, width]) => (
            <rect key={x} x={x} y={y} width={width} height="6.4" rx="1.6" />
          ))}
        </g>
      ))}
      <g className="part bag" style={{ "--level": 2 }}>
        <path d="M16.5 10V7.5A5.5 5.5 0 0 1 27.5 7.5V10" className="handle" />
        <path d="M10.5 9H33.5L35.5 27.4H8.5Z" className="body" />
        <path d="M17 14.5A5 5 0 0 0 27 14.5" className="smile" />
      </g>
    </g>
  )
}
