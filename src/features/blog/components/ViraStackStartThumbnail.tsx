import { FoldedPlanes } from "@/features/blog/components/FoldedPlanes"

/** A rocket folded from two planes. It climbs along its own axis on a longer flame. */
export function ViraStackStartThumbnail() {
  return (
    <g transform="rotate(45 22 22) translate(0 -1)">
      <g className="virastack-start-thumbnail">
        <g className="rocket">
          <path d="M17.8 36C17 41.5 19.5 45.5 22 50C24.5 45.5 27 41.5 26.2 36Z" className="flame" />
          <path
            d="M13 17L3 27V38L15 32ZM31 17L41 27V38L29 32Z"
            className="tone-deep trace-deep"
            strokeWidth="2.2"
          />
          <FoldedPlanes
            back="M22 -5C29 1 32 8 32 16L29 33H22Z"
            front="M22 -5C15 1 12 8 12 16L15 33H22Z"
          />
          <circle cx="22" cy="14" r="4.4" className="tone-white" />
        </g>
      </g>
    </g>
  )
}
