import { useId } from "react"

/** Half of Inter's digit height below the middle of the page area. */
const BASELINE = 36.1

type SiteVersionThumbnailProps = {
  /** The site version the post is about. */
  version: number
}

/** The template of the site renewal series: a browser window that shows the version it opened. */
export function SiteVersionThumbnail({ version }: SiteVersionThumbnailProps) {
  const id = useId()

  return (
    <g className="site-version-thumbnail">
      <rect y="2" width="44" height="40" rx="5" className="window" />
      <path d="M0 11V7A5 5 0 0 1 5 2H39A5 5 0 0 1 44 7V11Z" className="bar" />
      <circle cx="5.5" cy="6.5" r="1.4" className="dot" />
      <circle cx="10.1" cy="6.5" r="1.4" className="dot" />
      <circle cx="14.7" cy="6.5" r="1.4" className="dot" />
      <text x="22" y={BASELINE} className="number">
        {version}
      </text>
      <clipPath id={id}>
        <rect y="2" width="44" height="40" rx="5" />
      </clipPath>
      {/* Waits beyond the window's left edge. Set as "v11" with hidden digits, so the "v" finds its place whatever the number's width. */}
      <g clipPath={`url(#${id})`}>
        <text x="22" y={BASELINE} className="mark">
          <tspan className="letter">v</tspan>
          <tspan className="space">{version}</tspan>
        </text>
      </g>
    </g>
  )
}
