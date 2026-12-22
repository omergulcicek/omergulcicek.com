/** A magnifier goes over a list of checks. */
export function SiteAuditThumbnail() {
  return (
    <g className="site-audit-thumbnail">
      <rect width="37" height="41" rx="4.5" className="tone-paper" />
      <path d="M5 9L7.6 11.6L12 6.6" className="trace-accent" strokeWidth="2.6" />
      <rect x="16" y="8" width="14" height="2.4" rx="1.2" className="tone-gray" />
      <path d="M5 20L7.6 22.6L12 17.6" className="trace-accent" strokeWidth="2.6" />
      <path d="M5 31L7.6 33.6L12 28.6" className="trace-accent" strokeWidth="2.6" />
      <g className="part" style={{ "--level": 0, "--x": "-5px", "--y": "-7px" }}>
        <path d="M35 33L42.5 41" className="trace-card" strokeWidth="8.5" />
        <path d="M35 33L42 40.5" className="trace-second" strokeWidth="5" />
        <circle cx="27" cy="25" r="11" className="tint-1 trace-card" strokeWidth="7" />
        <circle cx="27" cy="25" r="11" className="tint-2 trace-second" strokeWidth="3.4" />
        <path d="M23 25.5L25.6 28.1L30 23.1" className="trace-accent" strokeWidth="3.4" />
      </g>
    </g>
  )
}
