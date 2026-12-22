import { ClaudeCodeIcon } from "@/components/shared/icons/claude-code"

/** Claude Code on a ruler. */
export function ClaudeCodeMeasureThumbnail() {
  return (
    <g className="claude-code-measure-thumbnail">
      <rect y="29" width="44" height="13" rx="3" className="tone-accent" />
      <path
        d="M4.5 30V35M9.5 30V32.6M14.5 30V35M19.5 30V32.6M24.5 30V35M29.5 30V32.6M34.5 30V35M39.5 30V32.6"
        className="trace-ink"
        strokeWidth="1.7"
      />
      <g className="part" style={{ "--level": 0, "--x": "5px", "--y": "-2px" }}>
        <ClaudeCodeIcon x="5" y="-1" width="34" height="34" />
      </g>
    </g>
  )
}
