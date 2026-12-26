import { useId } from "react"

import { OpenAiIcon } from "@/features/blog/icons/openai"

/**
 * Is frontend running out? Its battery is low, but while the row is hovered the AI beside it charges
 * it back to full.
 */
export function FrontendBatteryThumbnail() {
  const id = useId()

  return (
    <g transform="matrix(0.88 0 0 0.88 2.20 1.76)">
      <g className="frontend-battery-thumbnail">
        <clipPath id={id}>
          <rect x="2" y="5" width="37" height="22" rx="3.5" />
        </clipPath>
        <g clipPath={`url(#${id})`}>
          <rect x="2" y="5" width="37" height="22" rx="3.5" className="charge" />
        </g>
        <rect
          x="-2"
          y="1"
          width="45"
          height="30"
          rx="7"
          className="trace-paper"
          strokeWidth="3.6"
        />
        <path d="M46.8 11.5V20.5" className="trace-paper" strokeWidth="4" />
        <path
          d="M17 10.5L11.5 16L17 21.5M27 10.5L32.5 16L27 21.5M24 8.5L20 23.5"
          className="trace-white"
          strokeWidth="3.4"
        />
        <g className="charger">
          <circle cx="35" cy="35.5" r="12.6" className="tone-card" />
          <circle cx="35" cy="35.5" r="10" className="socket trace-paper" strokeWidth="1.2" />
          <OpenAiIcon x="26.4" y="26.9" width="17.2" height="17.2" />
        </g>
      </g>
    </g>
  )
}
