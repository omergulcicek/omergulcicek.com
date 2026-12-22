import { DESK_TOOLS } from "@/features/uses/constants/desk-tools.constants"
import { deskPath } from "@/features/uses/helpers/desk-view"

/** The code on the screen, in units of the drawing. Every character is as wide as the next one. */
const CODE = { x: 183, y: 55, fontSize: 8, character: 4.8, lineHeight: 12.6 }

const toX = (column: number) => CODE.x + column * CODE.character
const toY = (line: number) => CODE.y + line * CODE.lineHeight

type TypedProps = { level: number; line: number; column: number; length: number }

/** Hides a piece of code and uncovers it from the left, character by character. */
function TypingCover({ level, line, column, length }: TypedProps) {
  return (
    <rect
      className="desk-typing"
      style={{ "--level": level }}
      x={toX(column) - 0.4}
      y={toY(line) - 8.5}
      width={length * CODE.character + 1}
      height={CODE.lineHeight - 0.5}
      fill="oklch(0.185 0.004 260)"
    />
  )
}

/** A 27-inch monitor on its tripod, 61 cm wide. The editor on it names a tool with every key. */
export function DeskMonitor({ wallpaperId }: { wallpaperId: string }) {
  return (
    <g>
      <path
        d={deskPath([
          { x: -1.6, z: -3 },
          { x: 1.6, z: -3 },
          { x: 15, z: 9 },
          { x: 12.6, z: 9.8 },
          { x: 0, z: 1.5 },
          { x: -12.6, z: 9.8 },
          { x: -15, z: 9 }
        ])}
        fill="oklch(0.27 0.004 260)"
      />
      <path d="M311 190H329L327 247Q320 252 313 247Z" fill="oklch(0.23 0.004 260)" />

      <rect x="161" y="16" width="318" height="184" rx="4" fill="oklch(0.1 0 0)" />
      <rect
        x="161.250"
        y="16.250"
        width="317.500"
        height="183.500"
        rx="3.750"
        fill="none"
        stroke="oklch(1 0 0 / 0.16)"
        strokeWidth="0.5"
      />
      <g className="desk-screen">
        <rect
          x="163.500"
          y="18.500"
          width="313"
          height="177.500"
          rx="1.500"
          fill={`url(#${wallpaperId})`}
        />
        <rect
          x="173"
          y="27"
          width="294"
          height="124"
          rx="5"
          fill="oklch(0.185 0.004 260)"
          stroke="oklch(1 0 0 / 0.14)"
          strokeWidth="0.5"
        />
        <path
          d="M181.500 35h.01M188 35h.01M194.500 35h.01"
          stroke="oklch(1 0 0 / 0.24)"
          strokeWidth="3.400"
          strokeLinecap="round"
        />
        <text x="320" y="37.200" textAnchor="middle" className="desk-code" fontSize="6.500">
          uses.ts
        </text>

        <g className="desk-code" fontSize={CODE.fontSize}>
          <text x={toX(0)} y={toY(0)}>
            const <tspan fill="oklch(0.92 0 0)">desk</tspan> = {"{"}
          </text>
          <TypingCover level={-1} line={0} column={0} length={14} />
          {DESK_TOOLS.map(({ name, color, code }, level) => {
            const { line, column, before, after } = code
            return (
              <g key={name}>
                <text x={toX(column)} y={toY(line)} xmlSpace="preserve">
                  {before}
                  <tspan fill={color}>&quot;{name}&quot;</tspan>
                  {after}
                </text>
                <TypingCover
                  level={level}
                  line={line}
                  column={column}
                  length={before.length + name.length + 2 + after.length}
                />
              </g>
            )
          })}
          <text x={toX(0)} y={toY(7)}>
            {"}"}
          </text>
          <TypingCover level={DESK_TOOLS.length} line={7} column={0} length={1} />
        </g>
      </g>
    </g>
  )
}
