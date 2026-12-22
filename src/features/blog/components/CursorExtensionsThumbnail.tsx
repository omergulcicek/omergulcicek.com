import { CursorIcon } from "@/components/shared/icons/cursor"

/** Cursor with an extension: the piece comes off, then snaps back on with a small knock. */
export function CursorExtensionsThumbnail() {
  return (
    <g transform="matrix(0.94 0 0 0.94 1.32 0.85)">
      <g className="cursor-extensions-thumbnail">
        <g className="editor">
          <rect x="-1" width="38" height="38" rx="8.5" className="tone-paper" />
          <CursorIcon x="5.5" y="4.8" width="25" height="28.4" />
        </g>
        <g className="extension">
          <g transform="translate(9.4 9.4) scale(0.8)">
            {" "}
            <path
              d="M23.5 25H29A4 4 0 1 1 36 25H41.5A2.5 2.5 0 0 1 44 27.5V32.5A4 4 0 1 0 44 39.5V42A2.5 2.5 0 0 1 41.5 44.5H23.5A2.5 2.5 0 0 1 21 42V27.5A2.5 2.5 0 0 1 23.5 25Z"
              className="tone-accent trace-card"
              strokeWidth="3"
              paintOrder="stroke"
            />
          </g>
        </g>
      </g>
    </g>
  )
}
