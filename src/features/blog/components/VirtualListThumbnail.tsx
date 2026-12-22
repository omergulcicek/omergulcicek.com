import { useId } from "react"

/** A virtual list: it scrolls, and only the rows inside the window are rendered. */
export function VirtualListThumbnail() {
  const id = useId()

  return (
    <g className="virtual-list-thumbnail">
      <clipPath id={`${id}-list`}>
        <rect y="1" width="44" height="42" />
      </clipPath>
      <clipPath id={`${id}-window`}>
        <rect y="8.5" width="44" height="27" />
      </clipPath>
      <g clipPath={`url(#${id}-list)`}>
        <g className="rows trace-ink" strokeWidth="3.4">
          <path d="M10 4H34" />
          <path d="M10 13H28" />
          <path d="M10 22H34" />
          <path d="M10 31H24" />
          <path d="M10 40H34" />
          <path d="M10 49H28" />
          <path d="M10 58H34" />
        </g>
      </g>
      <rect x="1.5" y="8.5" width="41" height="27" rx="5" className="tone-card" />
      <g clipPath={`url(#${id}-window)`}>
        <g className="rows trace-paper" strokeWidth="4">
          <path d="M10 4H34" />
          <path d="M10 13H28" />
          <path d="M10 22H34" />
          <path d="M10 31H24" />
          <path d="M10 40H34" />
          <path d="M10 49H28" />
          <path d="M10 58H34" />
        </g>
      </g>
      <rect
        x="1.5"
        y="8.5"
        width="41"
        height="27"
        rx="5"
        className="trace-accent"
        strokeWidth="3"
      />
    </g>
  )
}
