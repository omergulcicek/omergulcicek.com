import { FoldedPlanes } from "@/features/blog/components/FoldedPlanes"

/** The angles of the lines that make the asterisk. */
const LINES = [0, 60, 120]

/** The product's hidden character in its field. Its lines are pressed in one after the other. */
export function ViraStackPasswordThumbnail() {
  return (
    <g className="virastack-password-thumbnail">
      <FoldedPlanes
        back="M43 11V33Q43 43 33 43H12L30 1H33Q43 1 43 11Z"
        front="M1 11V33Q1 43 11 43H14L32 1H11Q1 1 1 11Z"
      />
      {LINES.map((angle, level) => (
        <g key={angle} transform={`rotate(${angle} 22 22)`}>
          <path
            d="M22 11.5V32.5"
            className="line trace-white"
            style={{ "--level": level }}
            strokeWidth="4.6"
          />
        </g>
      ))}
    </g>
  )
}
