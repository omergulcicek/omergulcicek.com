import { TurkuazIcon } from "@/components/shared/icons/turkuaz"
import { ArchiveCover } from "@/features/projects/components/ArchiveCover"

/** The framework's logo and its button, named by its Turkish class. When played, it is pressed. */
export function TurkuazCover() {
  return (
    <ArchiveCover tint="#03968a">
      <g transform="translate(56 37)">
        <TurkuazIcon x="0" y="1" width="36.3" height="54" />
        <rect x="48" y="16" width="80" height="30" rx="6" fill="#02554e" />
        <g className="archive-part" style={{ "--level": 2, "--move": "translateY(3px)" }}>
          <rect x="48" y="12" width="80" height="30" rx="6" fill="#03968a" />
          <text
            x="88"
            y="32"
            textAnchor="middle"
            className="font-mono"
            fontSize="15"
            fontWeight="600"
            letterSpacing="-0.3"
            fill="#fff"
          >
            .buton
          </text>
        </g>
        <path
          className="archive-part"
          style={{ "--move": "translate(-5px, -4px)" }}
          d="M119 37l3.6 16 3.6-5.6 6.4-1.6z"
          fill="#fff"
          stroke="#1c1c1c"
          strokeWidth="2"
          strokeLinejoin="round"
          paintOrder="stroke"
        />
      </g>
    </ArchiveCover>
  )
}
