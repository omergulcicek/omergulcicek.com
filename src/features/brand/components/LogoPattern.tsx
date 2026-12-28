import { useId } from "react"

import { LogoShape } from "@/components/shared/LogoShape"

/** One repeat: a logo in the middle and small ones where four of them meet. */
const REPEAT = 190
const CORNERS = [
  [0, 0],
  [REPEAT, 0],
  [0, REPEAT],
  [REPEAT, REPEAT]
] as const

/** The logo side by side, as tiles on a wall. */
export function LogoPattern() {
  const id = useId()

  return (
    <svg aria-hidden className="logo-pattern h-52 w-full rounded-xl sm:h-64">
      <defs>
        <pattern
          id={id}
          width={REPEAT}
          height={REPEAT}
          patternUnits="userSpaceOnUse"
          patternTransform="scale(0.5)"
        >
          <g transform={`translate(${REPEAT / 2} ${REPEAT / 2})`}>
            <LogoShape />
          </g>
          {CORNERS.map(([x, y]) => (
            <g key={`${x} ${y}`} transform={`translate(${x} ${y}) scale(0.3)`}>
              <LogoShape />
            </g>
          ))}
        </pattern>
      </defs>
      <rect className="logo-ground" width="100%" height="100%" />
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
