import { CursorIcon } from "@/components/shared/icons/cursor"
import { ClaudeIcon } from "@/features/blog/icons/claude"
import { ReactMarkIcon } from "@/features/blog/icons/react-mark"

/** React with the post's two AI tools, Claude and Cursor, as electrons that sway along its orbit. */
export function ReactAiStackThumbnail() {
  return (
    <g transform="matrix(0.92 0 0 0.92 1.76 1.76)">
      <g className="react-ai-stack-thumbnail">
        <ReactMarkIcon x="5" y="6.9" width="34" height="30.2" />
        <g transform="translate(22 22) rotate(-48)">
          <g className="electron">
            <g transform="rotate(48)">
              <circle r="10" className="tint-1 trace-card" strokeWidth="2.6" paintOrder="stroke" />
              <ClaudeIcon x="-6.8" y="-6.8" width="13.6" height="13.6" />
            </g>
          </g>
        </g>
        <g transform="translate(22 22) rotate(132)">
          <g className="electron">
            <g transform="rotate(-132)" className="cursor">
              <circle
                r="10"
                className="tone-white trace-card"
                strokeWidth="2.6"
                paintOrder="stroke"
              />
              <CursorIcon x="-6" y="-6.8" width="12" height="13.6" />
            </g>
          </g>
        </g>
      </g>
    </g>
  )
}
