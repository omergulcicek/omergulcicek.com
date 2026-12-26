const ARMS = [0, 90, 180, 270]

type SparkleProps = { x: number; y: number; scale: number }

/** A four-pointed sparkle whose arms are folded down the middle: one side in light, one in shade. */
function Sparkle({ x, y, scale }: SparkleProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {ARMS.map((angle, level) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <g className="arm" style={{ "--level": level }} strokeWidth="1.4">
            <path d="M0 0V-22L6 -6Z" className="tone-deep trace-deep" />
            <path d="M0 0V-22L-6 -6Z" className="tone-accent trace-accent" />
          </g>
        </g>
      ))}
    </g>
  )
}

/** Two sparkles. Their arms draw in and unfold again, one after the other. */
export function ViraStackAiThumbnail() {
  return (
    <g className="virastack-ai-thumbnail">
      <Sparkle x={19} y={25} scale={1} />
      <Sparkle x={39} y={5} scale={0.42} />
    </g>
  )
}
