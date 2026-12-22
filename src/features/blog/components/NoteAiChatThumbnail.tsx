import { CursorIcon } from "@/components/shared/icons/cursor"
import { ClaudeIcon } from "@/features/blog/icons/claude"
import { GeminiIcon } from "@/features/blog/icons/gemini"
import { OpenAiIcon } from "@/features/blog/icons/openai"

/** Four of the AIs in the post's group chat, in the order they first speak. The middle two move together. */
const MESSAGES = [
  { from: "openai", level: 0, x: 0, y: 0, logo: <OpenAiIcon x="1" y="0" width="19" height="19" /> },
  {
    from: "claude",
    level: 2,
    x: 23,
    y: 0,
    logo: <ClaudeIcon x="4.5" y="3.5" width="12" height="12" />
  },
  {
    from: "gemini",
    level: 2,
    x: 0,
    y: 23,
    logo: <GeminiIcon x="4.1" y="3.1" width="12.8" height="12.8" />
  },
  {
    from: "cursor",
    level: 4,
    x: 23,
    y: 23,
    logo: <CursorIcon x="5.2" y="3.4" width="10.6" height="12.1" />
  }
]

/** The AIs talking behind the author's back: a group chat of their logos. */
export function NoteAiChatThumbnail() {
  return (
    <g className="note-ai-chat-thumbnail">
      {MESSAGES.map(({ from, level, x, y, logo }) => (
        <g key={from} transform={`translate(${x} ${y})`}>
          <g className={`note-part message ${from}`} style={{ "--level": level }}>
            {/* The tail points to the outer edge of its column. */}
            <path
              d="M5.5 0H15.5A5.5 5.5 0 0 1 21 5.5V13.5A5.5 5.5 0 0 1 15.5 19H6.5L1.3 20.9A0.95 0.95 0 0 1 0 20V5.5A5.5 5.5 0 0 1 5.5 0Z"
              transform={x > 0 ? "matrix(-1 0 0 1 21 0)" : undefined}
              className="bubble"
            />
            {logo}
          </g>
        </g>
      ))}
    </g>
  )
}
