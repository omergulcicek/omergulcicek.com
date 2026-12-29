import { useId } from "react"

import { LogoShape } from "@/components/shared/LogoShape"

const TILE = 250
const COLUMNS = 6
const ROWS = 3

/** Light on each tile's glaze, from 0 to 1. Tiles from one kiln are never the same blue. */
const GLAZES = [
  0.04, 0, 0.06, 0.01, 0.05, 0, 0, 0.06, 0.02, 0.04, 0, 0.06, 0.05, 0.01, 0, 0.06, 0.02, 0.04
]

/** The logo as tiles on a wall, one on each. A phone shows the first three columns, so no tile is cut. */
export function LogoPattern() {
  const id = useId()

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${TILE * COLUMNS} ${TILE * ROWS}`}
      preserveAspectRatio="xMinYMid slice"
      className="logo-pattern aspect-square w-full rounded-xl sm:aspect-[2/1]"
    >
      <defs>
        <pattern id={id} width={TILE} height={TILE} patternUnits="userSpaceOnUse">
          <rect className="logo-ground" x="1.5" y="1.5" width={TILE - 3} height={TILE - 3} rx="4" />
          <g transform={`translate(${TILE / 2} ${TILE / 2}) scale(0.95)`}>
            <LogoShape />
          </g>
        </pattern>
      </defs>
      <rect className="logo-grout" width="100%" height="100%" />
      <rect width="100%" height="100%" fill={`url(#${id})`} />
      {GLAZES.map((opacity, index) => {
        const x = (index % COLUMNS) * TILE
        const y = Math.floor(index / COLUMNS) * TILE
        return (
          <rect
            key={`${x} ${y}`}
            className="logo-glaze"
            x={x + 1.5}
            y={y + 1.5}
            width={TILE - 3}
            height={TILE - 3}
            rx="4"
            opacity={opacity}
          />
        )
      })}
    </svg>
  )
}
