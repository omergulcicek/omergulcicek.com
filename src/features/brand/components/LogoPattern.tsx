import { useId } from "react"

import { LogoShape } from "@/components/shared/LogoShape"

const TILE = 250
const COLUMNS = 6
const ROWS = 3

const CORNERS = [
  [0, 0],
  [TILE, 0],
  [0, TILE],
  [TILE, TILE]
] as const

/** Light on each tile's glaze, from 0 to 1. Tiles from one kiln are never the same blue. */
const GLAZES = [
  0.04, 0, 0.06, 0.01, 0.05, 0, 0, 0.06, 0.02, 0.04, 0, 0.06, 0.05, 0.01, 0, 0.06, 0.02, 0.04
]

/**
 * The logo as tiles on a wall. Every corner of a tile holds a quarter of a smaller logo, which is
 * whole where four tiles meet. A phone shows the first three columns, so no tile is cut.
 */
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
          <rect className="logo-ground" width={TILE} height={TILE} />
          {CORNERS.map(([x, y]) => (
            <g key={`${x} ${y}`} transform={`translate(${x} ${y}) scale(0.5)`}>
              <LogoShape />
            </g>
          ))}
          <g transform={`translate(${TILE / 2} ${TILE / 2}) scale(1.05)`}>
            <LogoShape />
          </g>
          {/* Over the small logos, since they are cut between the tiles. */}
          <path className="logo-grout" d={`M0 0H${TILE}V${TILE}H0Z`} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
      {GLAZES.map((opacity, index) => {
        const x = (index % COLUMNS) * TILE
        const y = Math.floor(index / COLUMNS) * TILE
        return (
          <rect
            key={`${x} ${y}`}
            className="logo-glaze"
            x={x}
            y={y}
            width={TILE}
            height={TILE}
            opacity={opacity}
          />
        )
      })}
    </svg>
  )
}
