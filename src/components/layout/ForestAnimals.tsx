import type { CSSProperties } from "react"

/** Each bird has a tree top to land on, in the units of the forest's drawing. */
const BIRDS = [
  { x: 104, y: 26, delay: 0 },
  { x: 52, y: 30, delay: 0.7 },
  { x: 29, y: 24, delay: 1.5 }
]

/** Each fox walks to a gap between the front trees. The second one is a cub. */
const FOXES = [
  { x: 128, size: 1.2, delay: 0 },
  { x: 149, size: 0.85, delay: 1.4 }
]

/** Now and then three birds land on the trees, look around and fly away. */
export function ForestBirds() {
  return BIRDS.map(({ x, y, delay }) => (
    <g key={x} transform={`translate(${x} ${y})`}>
      <g className="bird" style={{ "--delay": `${delay}s` } as CSSProperties}>
        <g className="height">
          <g className="look">
            <path d="M-3.6-2.6-2.5-3.6C-1.7-4-1-3.5-.7-2.8L3.8-.9 1.2-.5C-.6.2-2.2-.4-2.6-2.2Z" />
            <g className="wings">
              <path d="M-.9-2.4C.2-5.2 2-6.6 4.2-7 3.6-4.6 2.6-2.6 1-1.4Z" className="wing" />
            </g>
          </g>
        </g>
      </g>
    </g>
  ))
}

/** Now and then a fox and its cub come out of the dark, stop to look and go back. */
export function ForestFoxes({ ground }: { ground: number }) {
  return FOXES.map(({ x, size, delay }) => (
    <g key={x} transform={`translate(${x} ${ground}) scale(${size})`}>
      <g className="fox" style={{ "--delay": `${delay}s` } as CSSProperties}>
        <g className="turn">
          <g className="tail">
            <path d="M4.4-4.9C7-6.4 10.4-6.4 12.4-4 10-2.4 6.8-2.5 4.6-3.5Z" />
            <path d="M10.6-5.4C11.4-5 12-4.5 12.4-4 11.6-3.4 10.8-3.1 10-2.9Z" className="white" />
          </g>
          <g className="legs still">
            <path d="M-3.4-3V0M-2-3V0M3.2-3V0M4.4-3V0" />
          </g>
          <g className="legs walking">
            <path d="M-3.4-3V0M4.4-3V0" className="step" />
            <path d="M-2-3V0M3.2-3V0" className="step other" />
          </g>
          <path d="M-4.4-5.7C-2-6.3 3-6.4 5-5.2 6-4.4 5.6-2.6 4.4-2.3H-3.4C-5-2.5-5.4-4.7-4.4-5.7Z" />
          <g className="head">
            <path d="M-3.2-5.6-3.7-9.6-5.1-8.2-6.3-9.4-6.8-7.3-9.6-5.4C-8-4.3-5-3.9-3.2-4.6Z" />
            <path d="M-9.6-5.4C-8.2-4.4-6.2-4-4.8-4.2L-6.6-5.7Z" className="white" />
          </g>
        </g>
      </g>
    </g>
  ))
}
