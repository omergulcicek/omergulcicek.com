/** A poll about CSS frameworks: a ballot drops into its box. */
export function FrameworkPollThumbnail() {
  return (
    <g className="framework-poll-thumbnail">
      <g className="ballot">
        <rect x="11" y="0" width="22" height="27" rx="3" className="tone-paper" />
        <path d="M16.500 9.5L20.500 13.5L27.500 5.5" className="trace-second" strokeWidth="3.6" />
      </g>
      <path d="M4 24H40V38A5 5 0 0 1 35 43H9A5 5 0 0 1 4 38Z" className="tone-accent" />
      <rect x="0" y="19" width="44" height="8" rx="3" className="lid" />
      <path d="M15 34H29" className="trace-white" strokeWidth="3.6" />
    </g>
  )
}
