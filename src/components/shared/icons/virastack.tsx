import { useId } from "react"
import type { ComponentProps } from "react"

const FRONT = "M22 34L42.53 20L73 98L47 98Z"

/** The ViraStack mark, from the brand kit on virastack.com. */
export function ViraStackIcon(props: ComponentProps<"svg">) {
  const id = useId()

  return (
    <svg viewBox="12 12 96 96" fill="none" aria-hidden {...props}>
      <defs>
        <linearGradient id={`${id}-back`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b6b62" />
          <stop offset="1" stopColor="#00baa6" />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
      </defs>
      <g strokeWidth="5" strokeLinejoin="round">
        <path
          d="M98 34L77.47 20L47 98L73 98Z"
          fill={`url(#${id}-back)`}
          stroke={`url(#${id}-back)`}
        />
        <g filter={`url(#${id}-shadow)`} opacity="0.34">
          <path d={FRONT} fill="#000" stroke="#000" transform="translate(5 3)" />
        </g>
        <path d={FRONT} fill="#00baa6" stroke="#00baa6" />
      </g>
    </svg>
  )
}
