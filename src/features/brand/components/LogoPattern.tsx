import { useId } from "react"

import { LogoShape } from "@/components/shared/LogoShape"

const TILE = 250
const COLUMNS = 6
const ROWS = 3

/** Light on each tile's glaze, from 0 to 1. Tiles from one kiln are never the same blue. */
const GLAZES = [
  0.04, 0, 0.06, 0.01, 0.05, 0, 0, 0.06, 0.02, 0.04, 0, 0.06, 0.05, 0.01, 0, 0.06, 0.02, 0.04
]

/** Where the corners of a tile are, and the turn that points a leaf from there to its middle. */
const CORNERS = [
  { x: 0, y: 0, angle: 135 },
  { x: TILE, y: 0, angle: 225 },
  { x: TILE, y: TILE, angle: 315 },
  { x: 0, y: TILE, angle: 45 }
]

/**
 * The logo as tiles on a wall, one on each. Their corners hold a quarter of a second flower, which
 * is only whole where four tiles meet. A phone shows the first three columns, so no tile is cut.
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
          <rect className="logo-ground" x="1.5" y="1.5" width={TILE - 3} height={TILE - 3} rx="4" />
          {CORNERS.map(({ x, y, angle }) => (
            <g key={angle} transform={`translate(${x} ${y}) rotate(${angle})`}>
              <path className="logo-leaf" d="M0 -13C-15 -25 -16 -42 0 -62C16 -42 15 -25 0 -13Z" />
              <circle className="logo-seed" cy="-74" r="4.5" />
            </g>
          ))}
          <g transform={`translate(${TILE / 2} ${TILE / 2}) scale(0.92)`}>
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
