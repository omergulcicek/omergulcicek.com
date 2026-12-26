import { cn } from "cn"

/** Each panel's place, and where it drifts to when the system comes apart. */
const PANELS = [
  { x: 0, y: 0, width: 21, drift: { "--x": "-3px", "--y": "-3px", "--tilt": "-6deg" } },
  { x: 23, y: 0, width: 21, drift: { "--x": "3px", "--y": "-2px", "--tilt": "5deg" } },
  { x: 0, y: 23, width: 13.4, drift: { "--x": "-3px", "--y": "2px", "--tilt": "7deg" } },
  { x: 15.3, y: 23, width: 13.4, drift: { "--x": "0px", "--y": "4px", "--tilt": "-6deg" } },
  { x: 30.6, y: 23, width: 13.4, drift: { "--x": "2px", "--y": "2px", "--tilt": "8deg" } }
]

/** Around the last panel's center. A little smaller, so its corners stay in the safe area. */
const LEAN = "translate(37.3 33.5) rotate(9) scale(0.87) translate(-37.3 -33.5)"

/** Five admin panels in one grid and one color. The last one still shows where they came from. */
export function FivePanelsThumbnail() {
  return (
    <g className="five-panels-thumbnail">
      {PANELS.map(({ x, y, width, drift }, index) => {
        const isOdd = index === PANELS.length - 1

        return (
          <g key={`${x}-${y}`} className="part" style={drift}>
            <g transform={isOdd ? LEAN : undefined} className={cn("panel", isOdd && "odd")}>
              <rect x={x} y={y} width={width} height="21" rx="3" />
              <rect
                x={x + 2.6}
                y={y + 3}
                width={width * 0.4}
                height="2.2"
                rx="1.1"
                className="title"
              />
              <rect
                x={x + 2.6}
                y={y + 7.8}
                width={width - 5.2}
                height="10.6"
                rx="1.4"
                className="content"
              />
            </g>
          </g>
        )
      })}
    </g>
  )
}
