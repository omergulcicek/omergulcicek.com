/** The center of each layer's top face, from the raw value at the bottom to the component on top. */
const LAYERS = [29.4, 20.2, 11]

function Slab({ className }: { className: string }) {
  return (
    <g className={className}>
      <path d="M1.5 0V3.6L22 13.6V10Z" className="left" />
      <path d="M42.5 0V3.6L22 13.6V10Z" className="right" />
      <path d="M22-10L42.5 0L22 10L1.5 0Z" className="top" />
    </g>
  )
}

/** The three token layers in one color, because they all get it from the value at the bottom. */
export function DesignTokenThumbnail() {
  return (
    <g className="design-token-thumbnail">
      {LAYERS.map((y, level) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path d="M22-10L42.5 0V3.6L22 13.6L1.5 3.6V0Z" className="gap" />
          <Slab className="slab" />
          <g className="changed" style={{ "--level": level }}>
            <Slab className="slab other" />
          </g>
        </g>
      ))}
    </g>
  )
}
