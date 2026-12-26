import { ArchiveCover } from "@/features/projects/components/ArchiveCover"
import { GulpIcon } from "@/features/projects/icons/gulp"

/** Styles, scripts and pages, in the colors of their languages. */
const COLORS = ["#cf649a", "#f7df1e", "#e8703a"]
const GAP = 34
const BELT_Y = 88
const CUP_X = 120

/** The belt moves one round of colors, and then looks as it did at the start. */
const FILES = [...COLORS, ...COLORS, ...COLORS.slice(0, 2)].map((color, index) => ({
  color,
  x: index * GAP - 134
}))

/** Files ride a belt into gulp's cup and leave it smaller. */
export function GulpCover() {
  return (
    <ArchiveCover tint="#d34a47">
      <path d={`M0 ${BELT_Y + 1}h240`} stroke="#fff" strokeOpacity="0.16" strokeWidth="2" />
      <svg width={CUP_X} height="120">
        <g className="archive-belt">
          {FILES.map(({ color, x }) => (
            <g key={x} transform={`translate(${x} ${BELT_Y - 30})`}>
              <path d="M3 0h13l8 8v19q0 3-3 3h-18q-3 0-3-3v-24q0-3 3-3z" fill={color} />
              <path
                d="M5.5 13h13M5.5 18.5h13M5.5 24h8"
                stroke="#1c1210"
                strokeOpacity="0.55"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      </svg>
      <svg x={CUP_X} width={CUP_X} height="120">
        <g className="archive-belt">
          {FILES.map(({ color, x }) => (
            <g key={x} transform={`translate(${x} ${BELT_Y - 17})`}>
              <path
                d="M2.5 0h7l4.5 4.5v10q0 2.5-2.5 2.5h-9q-2.5 0-2.5-2.5v-12q0-2.5 2.5-2.5z"
                fill={color}
              />
              <path
                d="M4 10.5h6"
                stroke="#1c1210"
                strokeOpacity="0.55"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      </svg>
      <g className="archive-cup">
        {/* The letters and the seam are holes in the logo. Both are filled up to the cup's outline. */}
        <path d={`M${CUP_X - 20.1} 46h40.2l-4.2 38h-31.8z`} fill="#fff3e6" />
        <path d={`M${CUP_X - 15.9} 84h31.8l-.5 5h-30.8z`} fill="#2b1715" />
        <GulpIcon x={CUP_X - 21} y="16" width="42" height="93" />
      </g>
    </ArchiveCover>
  )
}
