import { DESK_TOOLS } from "@/features/uses/constants/desk-tools.constants"
import { keyCenter } from "@/features/uses/helpers/desk-keyboard"

const ICON = 18
const STEP = 26
const DOCK_Y = 173.5
const DOCK_WIDTH = DESK_TOOLS.length * STEP + 6

/** The dock of the monitor. Every logo leaves the key that types its name and lands in its place. */
export function DeskDock() {
  return (
    <g>
      <rect
        className="desk-screen"
        x={320 - DOCK_WIDTH / 2}
        y={DOCK_Y - 15}
        width={DOCK_WIDTH}
        height="30"
        rx="8"
        fill="oklch(1 0 0 / 0.1)"
        stroke="oklch(1 0 0 / 0.16)"
        strokeWidth="0.5"
      />
      {DESK_TOOLS.map(({ name, icon: Icon, key }, level) => {
        const x = 320 + (level - (DESK_TOOLS.length - 1) / 2) * STEP
        const from = keyCenter(key)
        return (
          <g
            key={name}
            className="desk-logo-across"
            style={{ "--level": level, "--x": `${from.x - x}px`, "--y": `${from.y - DOCK_Y}px` }}
          >
            <g className="desk-logo-up">
              <Icon x={x - ICON / 2} y={DOCK_Y - ICON / 2} width={ICON} height={ICON} />
            </g>
          </g>
        )
      })}
    </g>
  )
}
