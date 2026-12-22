import { ClaudeCodeIcon } from "@/components/shared/icons/claude-code"

/** A small terminal: Claude Code hops over the name of the file it reads, and the caret follows. */
export function SkillThumbnail() {
  return (
    <g className="skill-thumbnail">
      <rect x="0.5" y="1.5" width="43" height="41" rx="5" className="terminal" />
      <g className="part" style={{ "--level": 0, "--y": "-2.5px" }}>
        <ClaudeCodeIcon x="10.5" y="2.5" width="23" height="23" />
      </g>
      <text x="3.6" y="36.6" fontSize="11.4" textLength="33" className="file">
        skill
      </text>
      <rect
        x="38"
        y="27.4"
        width="1.8"
        height="10.6"
        rx="0.6"
        className="part caret"
        style={{ "--level": 1, "--x": "1.6px" }}
      />
    </g>
  )
}
