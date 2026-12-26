import { ArchiveCover } from "@/features/projects/components/ArchiveCover"
import { TurkceDokumanIcon } from "@/features/projects/icons/turkce-dokuman"

/** Markup, styles and script: the list holds software documents. */
const ENTRIES = [
  { sign: "<>", y: 10, length: 28 },
  { sign: "{}", y: 28, length: 20 },
  { sign: "()", y: 46, length: 25 }
]

/** The site's logo and its list of Turkish software documents. */
export function TurkceDokumanCover() {
  return (
    <ArchiveCover tint="#e20613">
      <g transform="translate(57.5 35) scale(1.065)">
        <TurkceDokumanIcon x="0" y="2" width="52" height="52" />
        {ENTRIES.map(({ sign, y, length }, level) => (
          <g
            key={sign}
            className="archive-part"
            style={{ "--level": level, "--move": "translateX(5px)" }}
          >
            <text
              x="64"
              y={y + 4.5}
              className="font-mono"
              fontSize="14"
              fontWeight="600"
              letterSpacing="-0.5"
              fill="#f2f2f2"
            >
              {sign}
            </text>
            <path d={`M89 ${y}h${length}`} stroke="#6e6e6e" strokeWidth="4" strokeLinecap="round" />
          </g>
        ))}
      </g>
    </ArchiveCover>
  )
}
