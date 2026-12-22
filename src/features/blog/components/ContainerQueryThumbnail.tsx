/** A container query: the container narrows, and the card inside stacks its text under its picture. */
export function ContainerQueryThumbnail() {
  return (
    <g className="container-query-thumbnail">
      <rect
        x="1.5"
        y="3"
        width="41"
        height="38"
        rx="5"
        vectorEffect="non-scaling-stroke"
        className="outline-box trace-accent"
        strokeWidth="2.2"
      />
      <rect x="7.5" y="10" width="13" height="24" rx="3" className="picture tone-second" />
      <g className="text trace-paper" strokeWidth="3.8">
        <path d="M26.500 18H36.500" />
        <path d="M26.500 26H36.500" />
      </g>
    </g>
  )
}
