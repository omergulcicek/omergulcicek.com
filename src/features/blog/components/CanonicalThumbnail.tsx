/** A signpost with two answers: the address that redirects and the real one. */
export function CanonicalThumbnail() {
  return (
    <g className="canonical-thumbnail">
      <rect x="19.8" y="2" width="4.4" height="42" rx="2" className="tone-gray" />
      <g className="part" style={{ "--level": 0, "--tilt": "-9deg" }}>
        <path
          d="M9 5H36A2.5 2.5 0 0 1 38.5 7.5V15.5A2.5 2.5 0 0 1 36 18H9L1.5 11.5Z"
          className="tone-accent"
        />
        <path d="M12 11.5H31M16 8L12 11.5L16 15" className="trace-white" strokeWidth="2.4" />
      </g>
      <g className="part" style={{ "--level": 1, "--x": "4px" }}>
        <path
          d="M35 21.5H8A2.5 2.5 0 0 0 5.5 24V32A2.5 2.5 0 0 0 8 34.5H35L42.5 28Z"
          className="tone-second"
        />
        <path d="M32 28H13M28 24.5L32 28L28 31.5" className="trace-white" strokeWidth="2.4" />
      </g>
    </g>
  )
}
