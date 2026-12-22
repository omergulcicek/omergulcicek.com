/** Tree tops leaning in a light wind, each at its own pace, and a bird on the smallest one. */
export function ForestDrawing() {
  return (
    <svg viewBox="0 0 200 140" className="size-full">
      <path d="M18 126q82-14 164 0z" fill="#2c3f2e" />
      <g className="milestone-tree" style={{ "--level": 1 }}>
        <path d="M63 86h8v36h-8z" fill="#7a5539" />
        <path d="M67 34c17 0 25 17 25 34s-11 28-25 28s-25-11-25-28s8-34 25-34z" fill="#4f8a55" />
        <path d="M67 34c17 0 25 17 25 34s-11 28-25 28q17-31 0-62z" fill="#3d7146" />
      </g>
      <g className="milestone-tree" style={{ "--level": 0 }}>
        <path d="M103 84h9v37h-9z" fill="#7a5539" />
        <path d="M107.500 8l31 48h-13l20 36h-76l20-36h-13z" fill="#3b7d5a" />
        <path d="M107.500 8l31 48h-13l20 36h-38z" fill="#2d6549" />
      </g>
      <g className="milestone-tree" style={{ "--level": 2 }}>
        <path d="M154 96h6v27h-6z" fill="#7a5539" />
        <circle cx="157" cy="84" r="18" fill="#7fae5c" />
        <path d="M157 66a18 18 0 0 1 0 36q12-18 0-36z" fill="#66954a" />
        <g className="milestone-bird">
          <path d="M146 58q2-9 11-9q9 1 9 9q0 8-10 8q-6 0-10-3l-9 1z" fill="#e8b04b" />
          <path d="M165 54l7 2.500l-7 2.500z" fill="#d9743a" />
          <circle cx="161" cy="55" r="1.500" fill="#1c1c1c" />
        </g>
      </g>
    </svg>
  )
}
