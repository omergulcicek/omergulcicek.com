/** A link that opens elsewhere: its arrow leaves the page and comes back. */
export function NewTabThumbnail() {
  return (
    <g className="new-tab-thumbnail">
      <rect x="2" y="9" width="33" height="33" rx="7" className="tone-accent" />
      <g className="arrow">
        <path d="M18 26L40 4M28 3H41V16" className="trace-card" strokeWidth="10" />
        <path d="M18 26L40 4M28 3H41V16" className="trace-paper" strokeWidth="4.4" />
      </g>
    </g>
  )
}
