/** A layout of named grid areas: the sidebar and the content trade places. */
export function GridAreasThumbnail() {
  return (
    <g className="grid-areas-thumbnail">
      <rect y="1" width="44" height="9" rx="2.5" className="tone-accent" />
      <rect y="13" width="13" height="18" rx="2.5" className="sidebar tone-second" />
      <rect x="16" y="13" width="28" height="18" rx="2.5" className="content tone-paper" />
      <rect y="34" width="44" height="9" rx="2.5" className="tone-gray" />
    </g>
  )
}
