type DiscProps = { x: number; width: number; rx: number; ry: number; className: string }

/** A plate seen a little from the right: its edge, and the face that catches the light. */
function Disc({ x, width, rx, ry, className }: DiscProps) {
  return (
    <g className={className}>
      <path
        d={`M${x - width} ${-ry}H${x}V${ry}H${x - width}A${rx} ${ry} 0 0 1 ${x - width} ${-ry}Z`}
        className="edge"
      />
      <ellipse cx={x} rx={rx} ry={ry} className="face" />
    </g>
  )
}

type BarProps = { from: number; to: number }

function Bar({ from, to }: BarProps) {
  return (
    <>
      <path d={`M${from} 0H${to}`} className="bar" />
      <path d={`M${from} -0.7H${to}`} className="bar-light" />
    </>
  )
}

/** An Olympic barbell. Its halves are apart, so the bar can bend under the plates. */
export function NoteBarbellThumbnail() {
  return (
    <g className="note-barbell-thumbnail">
      <g className="barbell">
        <g transform="translate(22 22) rotate(-11)">
          <g className="right">
            <Bar from={-0.4} to={12} />
            <Disc x={13.6} width={2.6} rx={3.6} ry={14.4} className="red" />
            <Disc x={16.2} width={2} rx={2.4} ry={9.4} className="yellow" />
            <Bar from={16.2} to={21.4} />
            <Disc x={19.6} width={1.8} rx={1.2} ry={3.6} className="steel" />
          </g>
          <g className="left">
            <Bar from={-21.4} to={-16} />
            <Disc x={-17.8} width={1.8} rx={1.2} ry={3.6} className="steel" />
            <Disc x={-15} width={2} rx={2.4} ry={9.4} className="yellow" />
            <Disc x={-12} width={2.6} rx={3.6} ry={14.4} className="red" />
            <Bar from={-12} to={0.4} />
          </g>
        </g>
      </g>
    </g>
  )
}
