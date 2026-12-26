import { ArchiveCover } from "@/features/projects/components/ArchiveCover"

const YELLOW = "#f7df1e"
const INK = "#1a1a1a"
const ROW = 30

/** The versions before it roll by; ES4 was never released. It starts and ends on 6. */
const VERSIONS = [6, 3, 5, 6]

/** What the version brought to the language, on both sides of the logo. */
const SYNTAX = [
  { text: "let", x: 52, y: 58, move: "translate(-4px, -2px)" },
  { text: "=>", x: 60, y: 88, move: "translate(-4px, 2px)" },
  { text: "...", x: 184, y: 56, move: "translate(4px, -2px)" },
  { text: "${}", x: 188, y: 88, move: "translate(4px, 2px)" }
]

/** JavaScript's yellow square with a counter for its version. */
export function Es6Cover() {
  return (
    <ArchiveCover tint={YELLOW}>
      {SYNTAX.map(({ text, x, y, move }, index) => (
        <text
          key={text}
          x={x}
          y={y}
          textAnchor="middle"
          className="archive-part font-mono"
          style={{ "--level": 9 + index, "--move": move }}
          fontSize="16"
          fontWeight="600"
          fill={YELLOW}
          fillOpacity="0.6"
        >
          {text}
        </text>
      ))}
      <rect x="87" y="32" width="66" height="66" fill={YELLOW} />
      <g className="font-sans" fontSize="27" fontWeight="700" fill={INK}>
        <text x="131.5" y="91.5" textAnchor="end" letterSpacing="-0.8">
          ES
        </text>
        <svg x="131" y="68" width="20" height={ROW}>
          <g className="archive-version">
            {VERSIONS.map((version, index) => (
              <text key={index} x="9" y={index * ROW + 23.5} textAnchor="middle">
                {version}
              </text>
            ))}
          </g>
        </svg>
      </g>
    </ArchiveCover>
  )
}
