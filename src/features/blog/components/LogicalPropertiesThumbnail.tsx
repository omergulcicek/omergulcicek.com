/** Logical properties: the reading direction flips, and the start border and the text follow it. */
export function LogicalPropertiesThumbnail() {
  return (
    <g className="logical-properties-thumbnail">
      <path d="M4 5V25" className="edge trace-accent" strokeWidth="5" />
      <path d="M14 6H40" className="first trace-paper" strokeWidth="4" />
      <path d="M14 15H31" className="second trace-paper" strokeWidth="4" />
      <path d="M14 24H36" className="third trace-paper" strokeWidth="4" />
      <path
        d="M4 38H40M33.500 32.5L40 38L33.500 43.5"
        className="arrow trace-accent"
        strokeWidth="4"
      />
    </g>
  )
}
