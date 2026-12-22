/** Two pieces that lock into each other: the route and the cache that refetches. */
export function RouterQueryThumbnail() {
  return (
    <g className="router-query-thumbnail">
      <g className="part" style={{ "--level": 0, "--x": "4px" }}>
        <path
          d="M21.5 8H41A3 3 0 0 1 45 11V33A3 3 0 0 1 41 36H21.5V29.8A7.3 7.3 0 0 0 21.5 14.2Z"
          className="tone-second"
        />
        <path
          d="M38.3 20A5 5 0 1 0 39 23.5M38.7 16.2V20.5H34.4"
          className="trace-white"
          strokeWidth="2"
        />
      </g>
      <g className="part" style={{ "--level": 0, "--x": "-4px" }}>
        <path
          d="M3 8H19V16.5A5 5 0 1 1 19 27.5V36H3A3 3 0 0 1 0 33V11A3 3 0 0 1 3 8Z"
          className="tone-accent"
        />
        <path
          d="M5 28V22A3.5 3.5 0 0 1 8.5 18.5H14M11 15L14.5 18.5L11 22"
          className="trace-white"
          strokeWidth="2.2"
        />
      </g>
    </g>
  )
}
