import { useId } from "react"

/** Text color by background: the letter turns dark or white exactly where the two colors meet. */
export function ColorContrastThumbnail() {
  const id = useId()

  return (
    <g className="color-contrast-thumbnail">
      <clipPath id={id}>
        <rect x="22" width="44" height="44" />
      </clipPath>
      <circle cx="22" cy="22" r="21" className="tone-accent" />
      <path d="M12.500 33L22 11L31.500 33M16 26H28" className="trace-dark" strokeWidth="4.6" />
      <g className="side" clipPath={`url(#${id})`}>
        <g className="still">
          <circle cx="22" cy="22" r="21" className="tone-second" />
          <path d="M12.500 33L22 11L31.500 33M16 26H28" className="trace-white" strokeWidth="4.6" />
        </g>
      </g>
    </g>
  )
}
