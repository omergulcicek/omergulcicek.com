import { FoldedPlanes } from "@/features/blog/components/FoldedPlanes"

/** City, district and neighborhood: each plate is smaller than the one around it. */
const PLATES = [
  { d: "M22 25L47 36L22 47L-3 36Z", opacity: 0.3 },
  { d: "M22 29L38 36L22 43L6 36Z", opacity: 0.55 },
  { d: "M22 32.5L30 36L22 39.5L14 36Z", opacity: 1 }
]

/** A pin over the plates of an address. It rises, the plates narrow the place down, and it lands. */
export function ViraStackAddressThumbnail() {
  return (
    <g className="virastack-address-thumbnail">
      {PLATES.map(({ d, opacity }, level) => (
        <path
          key={d}
          d={d}
          className="plate tone-deep trace-deep"
          style={{ "--level": level }}
          opacity={opacity}
          strokeWidth="2"
        />
      ))}
      <g className="pin">
        <FoldedPlanes
          back="M22 -3C31 -3 36 3.5 36 11C36 20 27 27 22 35Z"
          front="M22 -3C13 -3 8 3.5 8 11C8 20 17 27 22 35Z"
        />
        <circle cx="22" cy="11" r="5" className="tone-white" />
      </g>
    </g>
  )
}
