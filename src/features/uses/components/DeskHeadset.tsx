const EAR_CUP = "M-9-20C-12-10-12 10-9 20Q-6 25 1 24Q9 23 10 15V-15Q9-23 1-24Q-6-25-9-20Z"

/** A wireless headset standing on its ear cups: a wide band, a soft strap below it and a microphone. */
export function DeskHeadset() {
  return (
    <g transform="translate(570 222)">
      <ellipse cy="52" rx="50" ry="8" fill="oklch(0.1 0 0)" opacity="0.55" />
      <path
        d="M-37 14C-44-28-24-51 0-51S44-28 37 14"
        fill="none"
        stroke="oklch(0.3 0.005 260)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M-35-8C-32-33-16-41 0-41S32-33 35-8"
        fill="none"
        stroke="oklch(0.22 0.004 260)"
        strokeWidth="4.500"
      />
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${side * 36} 26) scale(${side} 1) rotate(-4)`}>
          <rect x="-15" y="-20" width="12" height="40" rx="6" fill="oklch(0.17 0.003 260)" />
          <path d={EAR_CUP} fill="oklch(0.29 0.005 260)" />
          <path
            className="desk-accent"
            d="M3-14Q5 0 3 14"
            fill="none"
            stroke="oklch(0.88 0.03 250)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      ))}
      <path
        d="M-34 42Q-30 53-14 50"
        fill="none"
        stroke="oklch(0.24 0.004 260)"
        strokeWidth="2.200"
        strokeLinecap="round"
      />
      <rect x="-17" y="46.500" width="10" height="6" rx="3" fill="oklch(0.19 0.004 260)" />
    </g>
  )
}
