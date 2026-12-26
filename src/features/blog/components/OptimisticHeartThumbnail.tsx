/** `useOptimistic`: the like shows at once, and the server's check turns green later. */
export function OptimisticHeartThumbnail() {
  return (
    <g className="optimistic-heart-thumbnail">
      <path
        d="M20 37C8 29 1 21.5 1 13.5C1 7.5 5.5 3 11 3C15 3 18 5.5 20 9C22 5.5 25 3 29 3C34.500 3 39 7.5 39 13.5C39 21.5 32 29 20 37Z"
        className="heart tone-accent"
      />
      <circle
        cx="34.5"
        cy="32.5"
        r="9"
        className="server tone-second trace-card"
        strokeWidth="2.6"
        paintOrder="stroke"
      />
      <path d="M30.500 32.8L33.500 35.8L38.800 30" className="trace-white" strokeWidth="2.8" />
    </g>
  )
}
