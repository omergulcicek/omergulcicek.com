type DayProps = { x: number; y: number; marked?: boolean }

function Day({ x, y, marked = false }: DayProps) {
  return (
    <g className={marked ? "marked" : "day"}>
      <rect x={x} y={y} width="4.4" height="4.4" rx="1.3" />
    </g>
  )
}

/** The same calendar on a laptop and a phone: the logs only show devices, never who uses them. */
export function NoteCalendarDevicesThumbnail() {
  return (
    <g className="note-calendar-devices-thumbnail">
      <g className="note-part" style={{ "--level": 0 }}>
        <rect x="1" y="2" width="36" height="28.5" rx="4" className="case" />
        <path d="M3.4 9H34.6V26.1A2 2 0 0 1 32.6 28.1H5.4A2 2 0 0 1 3.4 26.1Z" className="page" />
        <path
          d="M3.4 10.6V6.4A2 2 0 0 1 5.4 4.4H32.6A2 2 0 0 1 34.6 6.4V10.6Z"
          className="header"
        />
        <Day x={6} y={13.4} />
        <Day x={12.2} y={13.4} marked />
        <Day x={18.4} y={13.4} />
        <Day x={6} y={20.4} />
        <Day x={12.2} y={20.4} />
        <Day x={18.4} y={20.4} />
        <path d="M0 32H38V33A3.5 3.5 0 0 1 34.5 36.5H3.5A3.5 3.5 0 0 1 0 33Z" className="base" />
      </g>
      <g className="note-part" style={{ "--level": 2 }}>
        <rect x="23.5" y="10.5" width="22" height="34" rx="6" className="gap" />
        <rect x="25" y="12" width="19" height="31" rx="4.5" className="case" />
        <path
          d="M27 20H42V38.4A2.6 2.6 0 0 1 39.4 41H29.6A2.6 2.6 0 0 1 27 38.4Z"
          className="page"
        />
        <path
          d="M27 20.6V16.6A2.6 2.6 0 0 1 29.6 14H39.4A2.6 2.6 0 0 1 42 16.6V20.6Z"
          className="header"
        />
        <Day x={29.2} y={23.6} />
        <Day x={35.4} y={23.6} marked />
        <Day x={29.2} y={29.2} />
        <Day x={35.4} y={29.2} />
        <Day x={29.2} y={34.8} />
        <Day x={35.4} y={34.8} />
      </g>
    </g>
  )
}
