/** A web font that arrives fast: the bolt strikes, and the letter gets its real weight. */
export function FastFontsThumbnail() {
  return (
    <g className="fast-fonts-thumbnail">
      <rect x="1" y="1" width="36" height="42" rx="6" className="tone-paper" />
      <path d="M9 31L18 10L27 31M12.300 24.5H23.700" className="letter" strokeWidth="5" />
      <path
        d="M35 14L21 31H29.500L26 44L41 26H32.500Z"
        className="bolt tone-accent trace-card"
        strokeWidth="4.5"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
    </g>
  )
}
