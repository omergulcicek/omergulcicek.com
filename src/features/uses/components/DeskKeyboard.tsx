import { DESK_KEYS, KEYBOARD_COLUMNS } from "@/features/uses/constants/desk-keyboard.constants"
import { DESK_TOOLS } from "@/features/uses/constants/desk-tools.constants"
import {
  deskArea,
  KEYBOARD,
  keyCenter,
  keyFront,
  keyLight,
  keyTop
} from "@/features/uses/helpers/desk-keyboard"
import { deskPath } from "@/features/uses/helpers/desk-view"

const { back, front, side, height } = KEYBOARD
const BODY = { left: -side, right: side, back, front }

const TOPS = DESK_KEYS.map(keyTop).join("")
const FRONTS = DESK_KEYS.map(keyFront).join("")
const COLUMNS = Array.from({ length: Math.ceil(KEYBOARD_COLUMNS) }, (_, column) => {
  const keys = DESK_KEYS.filter((key) => Math.floor(key.column) === column)
  return {
    column,
    light: keys.map(keyLight).join(""),
    legends: keys
      .map(keyCenter)
      .map(({ x, y }) => `M${x - 1.3} ${y}h2.6`)
      .join("")
  }
})

/** The backlight comes on from left to right; then each tool's key lights up in the tool's color. */
export function DeskKeyboard({ glowId }: { glowId: string }) {
  return (
    <g>
      <path
        d={deskPath([
          { x: -side - 0.6, z: front + 1.4 },
          { x: side + 0.6, z: front + 1.4 },
          { x: side + 0.6, z: back },
          { x: -side - 0.6, z: back }
        ])}
        fill="oklch(0.1 0 0)"
        opacity="0.6"
      />
      <path
        d={deskPath([
          { x: -side, z: front, h: height },
          { x: side, z: front, h: height },
          { x: side, z: front },
          { x: -side, z: front }
        ])}
        fill="oklch(0.17 0.004 260)"
      />
      <path d={deskArea(BODY, height)} fill="oklch(0.21 0.004 260)" />

      {COLUMNS.map(({ column, light }) => (
        <path
          key={column}
          className="desk-backlight"
          style={{ "--level": column }}
          d={light}
          fill="oklch(0.86 0.035 250)"
        />
      ))}
      <path d={FRONTS} fill="oklch(0.13 0.003 260)" />
      <path d={TOPS} fill="oklch(0.235 0.005 260)" />
      {COLUMNS.map(({ column, legends }) => (
        <path
          key={column}
          className="desk-backlight"
          style={{ "--level": column }}
          d={legends}
          stroke="oklch(0.92 0.02 250)"
          strokeWidth="1"
          strokeLinecap="round"
        />
      ))}

      {DESK_TOOLS.map(({ name, key }, level) => {
        const { x, y } = keyCenter(key)
        return (
          <ellipse
            key={name}
            className="desk-key"
            style={{ "--level": level }}
            cx={x}
            cy={y + 1}
            rx="21"
            ry="13"
            fill={`url(#${glowId}-${level})`}
          />
        )
      })}
      {DESK_TOOLS.map(({ name, key, color }, level) => (
        <path
          key={name}
          className="desk-key"
          style={{ "--level": level }}
          d={keyTop(key)}
          fill={color}
        />
      ))}
    </g>
  )
}
