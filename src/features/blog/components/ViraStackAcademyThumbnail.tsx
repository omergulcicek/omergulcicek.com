import { FoldedPlanes } from "@/features/blog/components/FoldedPlanes"

/** The product's graduation cap. It is tossed a little, and the tassel swings as it lands. */
export function ViraStackAcademyThumbnail() {
  return (
    <g className="virastack-academy-thumbnail" transform="translate(1.1 1.8) scale(0.92)">
      <g className="cap">
        <path
          d="M8 23V34C15 41 29 41 36 34V23Z"
          className="tone-deep trace-deep"
          strokeWidth="2.2"
        />
        <FoldedPlanes back="M22 4L48 16L22 28Z" front="M22 4L-4 16L22 28Z" />
        <g className="tassel">
          <path d="M46.5 17V31" className="trace-accent" strokeWidth="2.6" />
          <circle cx="46.5" cy="33" r="3" className="tone-accent" />
        </g>
      </g>
    </g>
  )
}
