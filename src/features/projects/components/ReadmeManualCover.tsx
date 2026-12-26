import { ManualFigure } from "@/features/projects/components/ManualFigure"
import { ManualSteps } from "@/features/projects/components/ManualSteps"

/** Each command starts as a line in the terminal and ends as the caption of its drawing. */
const COMMANDS = [
  { text: "git clone", x: 35 },
  { text: "pnpm install", x: 154.5 },
  { text: "pnpm dev", x: 274 }
]
const CAPTION_Y = 263
const TERMINAL = { x: 128, y: 143, lineHeight: 28 }

/** A terminal opens into a sheet of paper, and its commands become the steps of a wordless manual. */
export function ReadmeManualCover() {
  return (
    <div className="project-cover">
      <svg className="project-cover-art manual-cover" viewBox="0 0 400 300">
        <rect className="manual-sheet" />
        <path
          className="manual-terminal"
          d="M104 108h.01M115 108h.01M126 108h.01"
          stroke="oklch(1 0 0 / 0.22)"
          strokeWidth="6"
        />
        <rect
          className="manual-terminal manual-caret"
          x="222"
          y="185"
          width="9"
          height="18"
          stroke="none"
        />
        <text className="manual-title" x="25" y="54">
          readme-manual
        </text>
        <ManualSteps />
        {COMMANDS.map(({ text, x }, index) => (
          <g key={text} transform={`translate(${x} ${CAPTION_Y})`}>
            <g
              className="manual-command"
              style={{
                // The one with the longest way leaves first, so the lines do not cross.
                "--level": COMMANDS.length - 1 - index,
                "--x": `${TERMINAL.x - x}px`,
                "--y": `${TERMINAL.y + index * TERMINAL.lineHeight - CAPTION_Y}px`
              }}
            >
              <text className="manual-prompt" x="-15">
                $
              </text>
              <text>{text}</text>
            </g>
          </g>
        ))}
        <g transform="translate(327 87) scale(0.5)">
          <g className="manual-figure">
            <ManualFigure />
          </g>
        </g>
      </svg>
    </div>
  )
}
