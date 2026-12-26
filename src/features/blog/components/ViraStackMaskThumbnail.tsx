import { FoldedPlanes } from "@/features/blog/components/FoldedPlanes"

const CHARACTERS = ["1", "2", "/", "2"]
const WIDTH = 9.5

/** A date being typed into a field: the slash comes by itself, between the digits. */
export function ViraStackMaskThumbnail() {
  return (
    <g className="virastack-mask-thumbnail">
      <FoldedPlanes
        back="M50 12V32Q50 36 46 36H18L34 8H46Q50 8 50 12Z"
        front="M-6 12V32Q-6 36 -2 36H22L36 8H-2Q-6 8 -6 12Z"
      />
      <svg x="-6" y="8" width="56" height="28">
        {CHARACTERS.map((character, index) => (
          <text
            key={index}
            x={5 + index * WIDTH}
            y="20"
            className="character font-mono"
            style={{ "--level": index }}
          >
            {character}
          </text>
        ))}
        <path d="M46 7.500V20.5" className="caret trace-white" strokeWidth="2.4" />
      </svg>
    </g>
  )
}
