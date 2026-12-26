/** The accessible figure on the badge that the circular gives to accessible sites. */
export function AccessibilityBadgeThumbnail() {
  return (
    <g className="accessibility-badge-thumbnail">
      <path
        d="M12 28L7 44L15 40.5L19 46L24 30ZM32 28L37 44L29 40.5L25 46L20 30Z"
        className="tone-second"
      />
      <g className="part" style={{ "--level": 0, "--scale": ".88" }}>
        <g transform="translate(22 17) scale(1.06)">
          <circle r="16" className="tone-accent trace-card" strokeWidth="2.6" paintOrder="stroke" />
          <circle cy="-9" r="2.8" className="tone-white" />
          <path
            d="M-9 -3.6L-2.5 -2.4V3L-5.5 11M9 -3.6L2.5 -2.4V3L5.5 11M-2.5 -2.6H2.5M-2.4 3H2.4M0 -2V3"
            className="trace-white"
            strokeWidth="2.8"
          />
        </g>
      </g>
    </g>
  )
}
