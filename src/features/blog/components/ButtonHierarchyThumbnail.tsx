/** Three buttons from strong to weak: filled, outlined and text only. One is the primary. */
export function ButtonHierarchyThumbnail() {
  return (
    <g className="button-hierarchy-thumbnail">
      <g className="part">
        <rect y="1" width="44" height="14" rx="5" className="primary" />
        <rect x="13" y="6.7" width="18" height="2.6" rx="1.3" className="primary-label" />
      </g>
      <rect x="1" y="19" width="42" height="12" rx="4.5" className="secondary" />
      <rect x="13" y="23.7" width="18" height="2.6" rx="1.3" className="label" />
      <rect x="14" y="38.7" width="16" height="2.6" rx="1.3" className="label" />
    </g>
  )
}
