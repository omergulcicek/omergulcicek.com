import { useId } from "react"

import { AstroIcon } from "@/features/blog/icons/astro"
import { ReactMarkIcon } from "@/features/blog/icons/react-mark"
import { VueIcon } from "@/features/blog/icons/vue"

/** The year's highlights on a podium of JavaScript yellow, in the order of their satisfaction. */
export function StateOfJsThumbnail() {
  const id = useId()

  return (
    <g className="state-of-js-thumbnail">
      <defs>
        <linearGradient id={`${id}-first`} x2="0" y2="1">
          <stop className="first-top" />
          <stop offset="1" className="first-bottom" />
        </linearGradient>
        <linearGradient id={`${id}-other`} x2="0" y2="1">
          <stop className="other-top" />
          <stop offset="1" className="other-bottom" />
        </linearGradient>
        <clipPath id={`${id}-podium`}>
          <rect y="-10" width="44" height="53" rx="2.5" />
        </clipPath>
      </defs>
      {/* The steps run past the floor, so no gap opens below them while they rise. */}
      <g clipPath={`url(#${id}-podium)`}>
        <g className="step" style={{ "--level": 1 }}>
          <rect y="25.5" width="16" height="28" rx="2" className="other-edge" />
          <rect y="27" width="16" height="28" fill={`url(#${id}-other)`} />
          <VueIcon x="0.6" y="13" width="12.6" height="10.8" />
        </g>
        <g className="step" style={{ "--level": 0 }}>
          <rect x="28" y="29.5" width="16" height="24" rx="2" className="other-edge" />
          <rect x="28" y="31" width="16" height="24" fill={`url(#${id}-other)`} />
          <ReactMarkIcon x="30.2" y="15.6" width="13.8" height="12.42" />
        </g>
        <g className="step" style={{ "--level": 2 }}>
          <rect x="14" y="18" width="16" height="36" rx="2" className="first-edge" />
          <rect x="14" y="19.5" width="16" height="36" fill={`url(#${id}-first)`} />
          <AstroIcon x="16" y="1" width="12" height="15" />
        </g>
      </g>
    </g>
  )
}
