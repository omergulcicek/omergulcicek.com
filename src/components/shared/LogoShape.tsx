/** Half of a curly bracket, from its tip to its foot. Both halves start at the tip, so they draw as one. */
const BRACKET_HALVES = [
  "M0 -81C0 -71 -6 -66.5 -14 -66.5C-22 -66.5 -29 -61 -29 -50V-43",
  "M0 -81C0 -71 6 -66.5 14 -66.5C22 -66.5 29 -61 29 -50V-43"
]

/** The brackets at the sides read as `{ }`; the other two make them a rose. */
const PETALS = [
  { angle: 270, kind: "logo-petal-side" },
  { angle: 90, kind: "logo-petal-side" },
  { angle: 0, kind: "logo-petal-turned" },
  { angle: 180, kind: "logo-petal-turned" }
]

const CORNER_ANGLES = [0, 90, 180, 270]

/**
 * The parts of the logo around the point 0 0, 88 units to each side, for an svg of any kind. Their
 * colors and movements are in `logo.css`. The angles are on outer groups, since a CSS transform
 * replaces the one of the attribute.
 */
export function LogoShape() {
  return (
    <g className="logo-shape">
      {PETALS.map(({ angle, kind }) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <g className={`logo-petal ${kind}`}>
            {BRACKET_HALVES.map((half) => (
              <path key={half} d={half} pathLength={1} />
            ))}
          </g>
        </g>
      ))}
      {CORNER_ANGLES.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path className="logo-corner" d="M46 -60H60V-46" />
        </g>
      ))}
      <circle className="logo-dot" r="19" />
    </g>
  )
}
