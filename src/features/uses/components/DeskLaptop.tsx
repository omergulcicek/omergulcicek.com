import { ClaudeCodeIcon } from "@/components/shared/icons/claude-code"
import { deskPath, deskPoint, turnOnDesk } from "@/features/uses/helpers/desk-view"

/** A 13-inch MacBook Pro, 30.4 by 21.2 cm, turned to the chair. */
const CENTER = { x: -43, z: 13 }
const TURN = 14
const HALF_WIDTH = 15.2
const HALF_DEPTH = 10.6
const LID = { height: 20.2, lean: 5 }

/** A point of the base; `u` and `v` go from -1 to 1 across and from back to front. */
const base = (u: number, v: number, h = 1.5) =>
  turnOnDesk({ x: CENTER.x + u * HALF_WIDTH, z: CENTER.z + v * HALF_DEPTH, h }, CENTER, TURN)

/** A point of the lid; `t` goes from 0 at the hinge to 1 at the top. */
const lid = (u: number, t: number) =>
  turnOnDesk(
    {
      x: CENTER.x + u * HALF_WIDTH,
      z: CENTER.z - HALF_DEPTH - t * LID.lean,
      h: 1.5 + t * LID.height
    },
    CENTER,
    TURN
  )

const area = (left: number, right: number, back: number, front: number) =>
  deskPath([base(left, back), base(right, back), base(right, front), base(left, front)])

/** Lays a 160 by 100 screen on the lid. */
const SCREEN = (() => {
  const topLeft = deskPoint(lid(-0.94, 0.94))
  const topRight = deskPoint(lid(0.94, 0.94))
  const bottomLeft = deskPoint(lid(-0.94, 0.09))
  const values = [
    (topRight.x - topLeft.x) / 160,
    (topRight.y - topLeft.y) / 160,
    (bottomLeft.x - topLeft.x) / 100,
    (bottomLeft.y - topLeft.y) / 100,
    topLeft.x,
    topLeft.y
  ]
  return `matrix(${values.map((value) => value.toFixed(4)).join(" ")})`
})()

const KEY_ROWS = Array.from({ length: 5 }, (_, row) => {
  const back = -0.66 + row * 0.135
  return Array.from({ length: 14 }, (_key, column) => {
    const left = -0.85 + column * 0.1215
    return area(left, left + 0.1, back, back + 0.105)
  }).join("")
}).join("")

export function DeskLaptop() {
  return (
    <g>
      <path
        d={deskPath([
          base(-1.03, -1, 0),
          base(1.03, -1, 0),
          base(1.05, 1.1, 0),
          base(-1.05, 1.1, 0)
        ])}
        fill="oklch(0.1 0 0)"
        opacity="0.5"
      />
      <path
        d={deskPath([base(-1, 1), base(1, 1), base(0.99, 1, 0.3), base(-0.99, 1, 0.3)])}
        fill="oklch(0.36 0.004 260)"
      />
      <path
        d={deskPath([base(1, -1), base(1, 1), base(0.99, 1, 0.3), base(0.99, -1, 0.3)])}
        fill="oklch(0.3 0.004 260)"
      />
      <path d={area(-1, 1, -1, 1)} fill="oklch(0.47 0.005 260)" strokeLinejoin="round" />
      <path d={area(-0.87, 0.87, -0.82, 0.03)} fill="oklch(0.17 0.003 260)" />
      <path d={area(-0.74, 0.72, -0.79, -0.71)} fill="oklch(0.32 0.01 260)" />
      <path d={KEY_ROWS} fill="oklch(0.26 0.004 260)" />
      <path d={area(-0.44, 0.44, 0.14, 0.9)} fill="oklch(0.43 0.005 260)" />

      <path
        d={deskPath([lid(-1, 0), lid(1, 0), lid(1, 1), lid(-1, 1)])}
        fill="oklch(0.1 0 0)"
        stroke="oklch(0.5 0.005 260)"
        strokeWidth="1.200"
        strokeLinejoin="round"
      />
      <g transform={SCREEN}>
        <g className="desk-screen">
          <rect width="160" height="100" rx="1.500" fill="oklch(0.2 0.006 60)" />
          <path
            d="M8 8h.01M15 8h.01M22 8h.01"
            stroke="oklch(1 0 0 / 0.24)"
            strokeWidth="3.600"
            strokeLinecap="round"
          />
          <g className="desk-code" fontSize="8.500">
            <text x="8" y="28">
              ~ <tspan fill="oklch(0.92 0 0)">claude</tspan>
            </text>
          </g>
          <ClaudeCodeIcon x={8} y={42} width={18} height={18} />
          <text x="33" y="54.500" className="desk-code" fontSize="8.500">
            <tspan fill="oklch(0.92 0 0)">Claude Code</tspan>
          </text>
          <rect
            x="8"
            y="72"
            width="144"
            height="18"
            rx="3"
            fill="none"
            stroke="oklch(1 0 0 / 0.2)"
          />
          <text x="14" y="84" className="desk-code" fontSize="8.500">
            &gt;
          </text>
          <rect x="23" y="77" width="4.500" height="8.500" fill="oklch(0.8 0 0)" />
        </g>
      </g>
    </g>
  )
}
