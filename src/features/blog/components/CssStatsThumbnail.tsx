import { useId } from "react"

/** CSS usage as a column chart: the columns change a little in turn, from one shared base. */
export function CssStatsThumbnail() {
  const id = useId()

  return (
    <g className="css-stats-thumbnail">
      <clipPath id={id}>
        <rect width="44" height="42" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect
          x="0"
          y="22"
          width="12"
          height="60"
          rx="3"
          className="part tone-paper"
          style={{ "--level": 0, "--y": "-5px" }}
        />
        <rect
          x="16"
          y="3"
          width="12"
          height="60"
          rx="3"
          className="part tone-accent"
          style={{ "--level": 1, "--y": "8px" }}
        />
        <rect
          x="32"
          y="13"
          width="12"
          height="60"
          rx="3"
          className="part tone-gray"
          style={{ "--level": 2, "--y": "-5px" }}
        />
      </g>
    </g>
  )
}
