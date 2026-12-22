import { ArastaAwning } from "@/features/projects/components/ArastaAwning"
import { shade } from "@/features/projects/helpers/arasta-paint"

const WALL = shade("#a0d9ca")
const ACCENT = shade("#08857c")

/**
 * My own shop in the town, drawn like the app draws it: a tea house with shutters, a flat roof and
 * a chimney. Its ground line is y = 0, and `--level` is the order in which the parts arrive.
 */
export function ArastaShop() {
  return (
    <>
      <path className="arasta-rise" style={{ "--level": 0 }} d="M0 0V-152H184V0Z" fill={WALL} />

      <g className="arasta-drop" style={{ "--level": 4 }}>
        <path d="M134-236V-262H152V-236ZM131-262H155V-268H131Z" fill={shade("#a5563f")} />
      </g>
      <g className="arasta-drop" style={{ "--level": 2 }}>
        <path d="M0-152V-224H184V-152Z" fill={WALL} />
        <g transform="translate(0 -224)">
          <path className="arasta-glass" style={{ "--level": 0 }} d="M35 14H65V57H35Z" />
          <path className="arasta-glass" style={{ "--level": 1 }} d="M119 14H149V57H119Z" />
          <path d="M35 35H65M119 35H149" />
          <path
            d="M21 14H35V57H21ZM65 14H79V57H65ZM105 14H119V57H105ZM149 14H163V57H149Z"
            fill={ACCENT}
          />
          <path d="M25 24H31M25 35H31M25 46H31M69 24H75M69 35H75M69 46H75M109 24H115M109 35H115M109 46H115M153 24H159M153 35H159M153 46H159" />
          <Owner />
        </g>
      </g>
      <g className="arasta-drop" style={{ "--level": 4 }}>
        <path d="M0-224V-232H184V-224ZM-4-232H188V-238H-4Z" fill={ACCENT} />
      </g>

      <g className="arasta-pop" style={{ "--level": 3 }}>
        <TeaWindow />
      </g>
      <g className="arasta-pop" style={{ "--level": 4 }}>
        <path d="M122-84H166V0H122Z" fill={ACCENT} />
        <path d="M128-8V-38H160V-8ZM128-46V-76H160V-46Z" fill="none" strokeOpacity="0.45" />
        <circle cx="160" cy="-42" r="2" fill="#f2b632" />
        <rect x="168.5" y="-82" width="13" height="12" rx="1.5" fill="#b8232b" strokeWidth="1.25" />
        <text className="arasta-number" x="175" y="-72.8">
          1
        </text>
      </g>

      <g className="arasta-drop" style={{ "--level": 5 }}>
        <path d="M0-152H184V-108H0Z" fill={ACCENT} strokeWidth="2.5" />
        <text className="arasta-sign" x="92" y="-123.5">
          Gülçiçek Çayevi
        </text>
      </g>
      <g transform="translate(0 -108)">
        <g className="arasta-unroll" style={{ "--level": 7 }}>
          <ArastaAwning color="#08857c" />
        </g>
      </g>
    </>
  )
}

/** A double teapot and two tulip glasses. */
function TeaWindow() {
  return (
    <g transform="translate(12 -84)">
      <rect width="104" height="64" fill="#f3e3c6" />
      <path d="M54 53L58.5 48.5" strokeWidth="2.5" />
      <path d="M32 49Q26.5 52.5 32 57" fill="none" />
      <path d="M32 60V51Q32 45 43 45Q54 45 54 51V60Z" fill="#c9ccd1" />
      <path d="M49.5 41L54 37.5" />
      <path d="M36.5 38Q32 40.5 36.5 43.5" fill="none" strokeWidth="1.75" />
      <path d="M36.5 45V40Q36.5 36 43 36Q49.5 36 49.5 40V45Z" fill="#dfe2e6" />
      <circle cx="43" cy="34.5" r="1.5" fill="#4c5a70" />
      <path
        d="M63 47Q62 51 64.5 53.5Q62 56.5 63 59.5H70Q71 56.5 68.5 53.5Q71 51 70 47ZM76 47Q75 51 77.5 53.5Q75 56.5 76 59.5H83Q84 56.5 81.5 53.5Q84 51 83 47Z"
        fill="#c2412d"
      />
      <path d="M63 47H70M76 47H83" stroke="#f7fbfb" />
      <path d="M60.5 60H72.5M73.5 60H85.5" />
      <rect className="arasta-lamplight" width="104" height="64" stroke="none" />
      <rect x="-4" y="62" width="112" height="6" fill={ACCENT} />
    </g>
  )
}

/** The owner shows up at the lit window with a fez and a mustache, and waves. */
function Owner() {
  return (
    <svg x="94" y="-6" width="80" height="63" viewBox="94 -6 80 63">
      <g className="arasta-owner">
        <g transform="translate(134 32) scale(0.9)">
          <g className="arasta-arm">
            <circle cx="11" cy="34" r="3.2" fill="#f2c9a5" />
            <path d="M7 11.5Q12 10.5 13.500 16.500L14 32.500H8Z" fill="#ffffff" />
          </g>
          <path d="M-11 34V15.500Q-11 8.500-4 8.500H4Q11 8.500 11 15.500V34Z" fill="#ffffff" />
          <path
            d="M-4 8.500Q-11 8.500-11 15V34H-4.500Q-2 16-4 8.500ZM4 8.500Q11 8.500 11 15V34H4.500Q2 16 4 8.500Z"
            fill="#34486f"
          />
          <circle r="10" fill="#f2c9a5" />
          <path
            d="M-5.500 5C-4 2-1 2 0 3.500C1 2 4 2 5.500 5C3 6 1 6 0 5C-1 6-3 6-5.500 5Z"
            fill="#a65a32"
            strokeWidth="1.25"
          />
          <path
            d="M-5-1a1.400 1.400 0 1 0 2.800 0a1.400 1.400 0 1 0-2.800 0ZM2.200-1a1.400 1.400 0 1 0 2.800 0a1.400 1.400 0 1 0-2.800 0Z"
            fill="#1c1c1a"
            stroke="none"
          />
          <path
            d="M-9.500-5.500L-7.500-18.500C-3-20 3-20 7.500-18.500L9.500-5.500C4-8-4-8-9.500-5.500Z"
            fill="#b3262e"
          />
          <path d="M0-19C4-18 6-17 6-14.500" fill="none" />
          <path d="M5-14.500H7L8-8.500H4Z" fill="#2b2b28" strokeWidth="1" />
        </g>
      </g>
    </svg>
  )
}
