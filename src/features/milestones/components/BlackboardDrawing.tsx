/** A lesson on the blackboard: a piece of chalk underlines the tag, back and forth. */
export function BlackboardDrawing() {
  return (
    <svg viewBox="0 0 200 140" fill="none" className="size-full">
      <path
        d="M62 112L52 134M138 112L148 134"
        stroke="#7d5836"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <rect x="22" y="12" width="156" height="106" rx="9" fill="#7d5836" />
      <rect x="22" y="8" width="156" height="104" rx="9" fill="#b98553" />
      <rect x="31" y="17" width="138" height="86" rx="4" fill="#24443b" />
      <path
        d="M80 38L64 52L80 66M120 38L136 52L120 66M106 34L94 70"
        stroke="#eef3ea"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="milestone-chalk-line"
        d="M66 91H134"
        pathLength="1"
        stroke="#f2d479"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <g className="milestone-chalk">
        <path d="M135 89L143 78" stroke="#fffdf5" strokeWidth="6" strokeLinecap="round" />
      </g>
    </svg>
  )
}
