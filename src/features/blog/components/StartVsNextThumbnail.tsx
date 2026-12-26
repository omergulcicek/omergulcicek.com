import { NextjsIcon } from "@/components/shared/icons/nextjs"
import { TanStackIcon } from "@/components/shared/icons/tanstack"

/**
 * TanStack Start and Next.js run into each other, the same size: the post has no winner. At the hit
 * the cards stand upright with their edges touching, and sparks fly off both ends of the seam.
 */
export function StartVsNextThumbnail() {
  return (
    <g transform="matrix(0.92 0 0 0.92 1.76 2.22)">
      <g className="start-vs-next-thumbnail">
        <g className="card" style={{ "--x": "1px", "--tilt": "6deg" }}>
          <g transform="rotate(-6 10 22)">
            <rect x="1" y="6" width="20" height="32" rx="5" className="tint-1" />
            <TanStackIcon x="3.5" y="12.2" width="15" height="19.6" />
          </g>
        </g>
        <g className="card" style={{ "--x": "-1px", "--tilt": "-6deg" }}>
          <g transform="rotate(6 34 22)">
            <rect x="23" y="6" width="20" height="32" rx="5" className="tone-paper" />
            <NextjsIcon x="24.5" y="13.5" width="17" height="17" />
          </g>
        </g>
        <g className="sparks" strokeWidth="1.8">
          <path d="M22 6V-3" pathLength="1" />
          <path d="M20 5L15.5 -2" pathLength="1" />
          <path d="M24 5L28.5 -2" pathLength="1" />
          <path d="M20.5 39.5L17 46" pathLength="1" />
          <path d="M23.5 39.5L27 46" pathLength="1" />
        </g>
      </g>
    </g>
  )
}
