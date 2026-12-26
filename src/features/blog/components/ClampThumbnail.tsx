/** `clamp()`: the box stretches until its limits stop it. */
export function ClampThumbnail() {
  return (
    <g className="clamp-thumbnail">
      <path d="M2 6V38M42 6V38" className="trace-gray" strokeWidth="4" />
      {/* Two ends slide apart over a still middle, so the box widens and its corners keep their radius. */}
      <rect x="14" y="12" width="16" height="20" className="tone-accent" />
      <rect x="10" y="12" width="16" height="20" rx="4" className="left tone-accent" />
      <rect x="18" y="12" width="16" height="20" rx="4" className="right tone-accent" />
      <path d="M22 22H14.5M19 17.5L14.5 22L19 26.5" className="left trace-white" strokeWidth="3" />
      <path d="M22 22H29.5M25 17.5L29.5 22L25 26.5" className="right trace-white" strokeWidth="3" />
      <path d="M18 22H26" className="trace-white" strokeWidth="3" />
    </g>
  )
}
