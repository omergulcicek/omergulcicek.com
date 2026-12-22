import { useId } from "react"

import { GithubIcon } from "@/components/shared/icons/github"

/** A hand of player cards in Gitscout's three tiers, with GitHub in place of the footballer. */
export function GitscoutThumbnail() {
  const id = useId()

  return (
    <g className="gitscout-thumbnail">
      <defs>
        {["bronze", "silver", "gold"].map((tier) => (
          <linearGradient key={tier} id={`${id}-${tier}`} x2="1" y2="1" className={tier}>
            <stop className="light" />
            <stop offset="0.5" className="middle" />
            <stop offset="1" className="dark" />
          </linearGradient>
        ))}
        <linearGradient id={`${id}-sheen`}>
          <stop className="sheen-edge" />
          <stop offset="0.5" className="sheen-middle" />
          <stop offset="1" className="sheen-edge" />
        </linearGradient>
        <clipPath id={`${id}-face`}>
          <rect x="10" y="4" width="24" height="36" rx="3" />
        </clipPath>
      </defs>
      <g className="side" style={{ "--level": 0, "--fold": "11deg" }}>
        <g transform="rotate(-13 12.5 23.5)">
          <rect x="3" y="9" width="19" height="29" rx="2.4" fill={`url(#${id}-bronze)`} />
        </g>
      </g>
      <g className="side" style={{ "--level": 1, "--fold": "-11deg" }}>
        <g transform="rotate(13 31.5 23.5)">
          <rect x="22" y="9" width="19" height="29" rx="2.4" fill={`url(#${id}-silver)`} />
        </g>
      </g>
      <rect x="9.25" y="4" width="25.5" height="37.5" rx="3.75" className="shade" />
      <rect x="10" y="4" width="24" height="36" rx="3" fill={`url(#${id}-gold)`} />
      <rect x="11.1" y="5.1" width="21.8" height="33.8" rx="2" className="face" />
      <GithubIcon x="13" y="13" width="18" height="18" />
      <g clipPath={`url(#${id}-face)`}>
        {/* Waits outside the card, so it only shows while it passes. */}
        <g className="sheen">
          <rect
            x="-10"
            y="-4"
            width="14"
            height="52"
            transform="skewX(-14)"
            fill={`url(#${id}-sheen)`}
          />
        </g>
      </g>
    </g>
  )
}
