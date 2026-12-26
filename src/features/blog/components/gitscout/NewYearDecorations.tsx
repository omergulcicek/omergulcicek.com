import type { CSSProperties } from "react"

const RAY_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]

/** A firework burst: rays from the middle with sparks at their tips. */
function Firework({ size, color, style }: { size: number; color: string; style: CSSProperties }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className="absolute" style={style}>
      {RAY_ANGLES.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 20 20)`}>
          <line
            x1="20"
            y1={angle % 60 === 0 ? 11 : 13}
            x2="20"
            y2={angle % 60 === 0 ? 3 : 7}
            strokeWidth="2"
            strokeLinecap="round"
            style={{ stroke: color }}
          />
          {angle % 60 === 0 ? <circle cx="20" cy="1.5" r="1.4" style={{ fill: color }} /> : null}
        </g>
      ))}
      <circle cx="20" cy="20" r="2" style={{ fill: color }} />
    </svg>
  )
}

/** The white body is outlined, so it reads on the white card too. */
function Snowman({ size, style }: { size: number; style: CSSProperties }) {
  return (
    <svg viewBox="0 0 32 44" width={size} height={size * 1.375} className="absolute" style={style}>
      <circle
        cx="16"
        cy="32"
        r="10"
        fill="#fff"
        strokeWidth="1.5"
        style={{ stroke: "var(--gs-snow)" }}
      />
      <circle
        cx="16"
        cy="16"
        r="7"
        fill="#fff"
        strokeWidth="1.5"
        style={{ stroke: "var(--gs-snow)" }}
      />
      <rect x="12" y="2" width="8" height="7.5" rx="1" style={{ fill: "var(--gs-ink)" }} />
      <rect x="9.5" y="8.5" width="13" height="2.5" rx="1.2" style={{ fill: "var(--gs-ink)" }} />
      <circle cx="13.5" cy="15" r="1" style={{ fill: "var(--gs-ink)" }} />
      <circle cx="18.5" cy="15" r="1" style={{ fill: "var(--gs-ink)" }} />
      <path d="M16 17l5 1.5-5 1Z" style={{ fill: "var(--gs-carrot)" }} />
      <path
        d="M9.5 21.5c4 2 9 2 13 0l.5 2.5c-1 .4-2 .7-3 .9l1 4.5-2.4.5-1-4.6c-2.9.2-5.7-.3-8.6-1.3Z"
        style={{ fill: "var(--gs-scarf)" }}
      />
      <circle cx="16" cy="29" r="1.1" style={{ fill: "var(--gs-ink)" }} />
      <circle cx="16" cy="34" r="1.1" style={{ fill: "var(--gs-ink)" }} />
    </svg>
  )
}

function Snowflake({ size, style }: { size: number; style: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className="absolute" style={style}>
      {[0, 60, 120].map((angle) => (
        <g
          key={angle}
          transform={`rotate(${angle} 12 12)`}
          strokeWidth="1.6"
          strokeLinecap="round"
          style={{ stroke: "var(--gs-snow)" }}
        >
          <line x1="12" y1="2" x2="12" y2="22" />
          <path d="M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5" fill="none" />
        </g>
      ))}
    </svg>
  )
}

const GOLD = "var(--gs-frame-2)"
const BLUE = "var(--gs-firework)"

/** The New Year card's snowman, snowflakes and fireworks, placed as on gitscout.io. */
export function NewYearDecorations() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <Snowflake size={12} style={{ top: "28%", left: "17%" }} />
      <Snowman size={46} style={{ top: "37%", left: "2%", rotate: "-5deg" }} />
      <Snowflake size={15} style={{ top: "59%", left: "6%" }} />
      <Snowflake size={10} style={{ top: "13%", right: "30%" }} />
      <Firework size={32} color={GOLD} style={{ top: "11%", right: "5%" }} />
      <Firework size={36} color={BLUE} style={{ top: "30%", right: "2%" }} />
      <Snowflake size={13} style={{ top: "45%", right: "6%", rotate: "20deg" }} />
      <Firework size={26} color={GOLD} style={{ top: "53%", right: "4%" }} />
      <Firework size={20} color={GOLD} style={{ top: "15%", left: "39%" }} />
      <Snowflake size={9} style={{ top: "20%", left: "53%" }} />
    </div>
  )
}

/**
 * Snow settled on the top edge of a card: a soft drift with a few drips hanging over the frame.
 * Drawn for a 320 px wide card; it scales with its box.
 */
export function SnowCap() {
  return (
    <svg
      viewBox="0 0 320 64"
      preserveAspectRatio="none"
      aria-hidden
      className="pointer-events-none absolute -inset-x-1.5 -top-3 h-10 w-[calc(100%+0.75rem)]"
    >
      <defs>
        <linearGradient id="gs-snow-cap-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e6f1fb" />
        </linearGradient>
        <filter id="gs-snow-cap-shadow" x="-5%" y="-20%" width="110%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#7aa7d6" floodOpacity="0.45" />
        </filter>
      </defs>
      <path
        filter="url(#gs-snow-cap-shadow)"
        fill="url(#gs-snow-cap-fill)"
        d="M14 22 C14 10 26 4 40 6 C56 -2 74 2 86 8 C100 0 122 0 136 7 C152 -1 176 0 190 8 C206 0 230 1 244 8 C260 1 284 3 296 10 C308 8 314 16 306 24
           C302 29 296 28 292 26 C290 34 284 42 279 41 C274 40 274 32 272 27 C262 30 250 28 242 26 C240 31 236 34 232 31
           C226 28 220 30 210 28 C206 38 200 50 194 49 C188 48 190 36 188 28 C176 30 162 30 152 28 C146 30 140 32 134 28
           C124 30 112 29 104 27 C102 33 97 37 92 34 C88 31 86 28 78 28 C70 30 60 30 54 28 C52 36 47 44 42 43 C37 42 38 34 36 28
           C28 30 18 29 14 22 Z"
      />
      <g fill="#ffffff" opacity="0.9">
        <circle cx="62" cy="12" r="1.6" />
        <circle cx="148" cy="10" r="1.2" />
        <circle cx="226" cy="13" r="1.5" />
        <circle cx="282" cy="15" r="1.1" />
      </g>
    </svg>
  )
}
