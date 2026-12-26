import { useId } from "react"

/** A browser tab with a countdown: the clock ticks, and a new title pushes the old one up. */
export function TabTitleThumbnail() {
  const id = useId()

  return (
    <g className="tab-title-thumbnail">
      <clipPath id={id}>
        <rect x="22" y="7" width="18" height="29" />
      </clipPath>
      <path
        d="M0 37C3 37 4 35.5 4 33V14A7 7 0 0 1 11 7H33A7 7 0 0 1 40 14V33C40 35.5 41 37 44 37Z"
        className="tone-paper"
      />
      <circle cx="14" cy="22" r="7.5" className="tone-accent" />
      <path d="M14 22H17.2" className="trace-white" strokeWidth="2.6" />
      <path d="M14 22V17.6" className="hand trace-white" strokeWidth="2.6" />
      <g clipPath={`url(#${id})`}>
        <g className="title" strokeWidth="6">
          <path d="M27 22H34" className="trace-ink" />
          <path d="M27 41H34" className="trace-accent" />
        </g>
      </g>
    </g>
  )
}
