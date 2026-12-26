import { useId } from "react"

/** `position: sticky`: the bar scrolls with the page until it reaches the top, and stays there. */
export function StickyBarThumbnail() {
  const id = useId()

  return (
    <g className="sticky-bar-thumbnail">
      <clipPath id={id}>
        <rect x="2" y="1" width="40" height="42" rx="5" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <path d="M2 1H42V43H2Z" className="tone-paper" />
        <g className="page trace-gray" strokeWidth="3.6">
          <path d="M9 -12H35" />
          <path d="M9 -3H35" />
          <path d="M9 20H35" />
          <path d="M9 29H35" />
          <path d="M9 38H35" />
          <path d="M9 47H35" />
          <path d="M9 56H35" />
          <path d="M9 65H35" />
        </g>
        <g className="bar">
          <rect x="2" y="1" width="40" height="12" className="tone-accent" />
          <circle cx="8.5" cy="7" r="2.6" className="tone-white" />
          <path d="M23 7H26M33 7H36" className="trace-white" strokeWidth="3" />
        </g>
      </g>
    </g>
  )
}
