/** One color per interest. The pointer clicks the violet one. */
const EVENTS = [
  { topic: "blue", x: 3.5, y: 5, height: 13 },
  { topic: "yellow", x: 16.5, y: 5, height: 8 },
  { topic: "pink", x: 29.5, y: 5, height: 17 },
  { topic: "green", x: 3.5, y: 20.5, height: 14 },
  { topic: "violet", x: 16.5, y: 15.5, height: 14 },
  { topic: "orange", x: 29.5, y: 24.5, height: 10 }
]

/** A calendar with an event for every interest. */
export function NoteCalendarEventsThumbnail() {
  return (
    <g className="note-calendar-events-thumbnail">
      <rect y="1" width="42" height="38" rx="5" className="page" />
      <path d="M14.5 5V35M27.5 5V35" className="days" />
      {EVENTS.map(({ topic, x, y, height }) => (
        <rect key={topic} x={x} y={y} width="9" height={height} rx="2.2" className={topic} />
      ))}
      <g className="pointer">
        <path
          d="M0 0V15.5L4.1 11.9L6.9 18L10.2 16.5L7.4 10.6L12.6 10.4Z"
          transform="translate(28 24)"
        />
      </g>
    </g>
  )
}
