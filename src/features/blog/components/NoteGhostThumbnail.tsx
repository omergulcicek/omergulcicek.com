/** A ghost in a browser window: someone who publishes, but whom nobody sees. */
export function NoteGhostThumbnail() {
  return (
    <g className="note-ghost-thumbnail">
      <rect y="3" width="44" height="38" rx="5" className="window" />
      <path d="M0 11.5V8A5 5 0 0 1 5 3H39A5 5 0 0 1 44 8V11.5Z" className="bar" />
      <circle cx="5.5" cy="7.3" r="1.4" className="button" />
      <circle cx="10" cy="7.3" r="1.4" className="button" />
      <g className="ghost">
        <g transform="translate(9.5 11.4) scale(0.89)">
          <path
            d="M0 34V14A14 14 0 0 1 28 14V34C28 36.4 25.2 37 23.8 35.2L22.6 33.7C21.4 32.2 19.4 32.2 18.2 33.7L16.2 36.1C15 37.6 13 37.6 11.8 36.1L9.8 33.7C8.6 32.2 6.6 32.2 5.4 33.7L4.2 35.2C2.8 37 0 36.4 0 34Z"
            className="sheet"
          />
          <ellipse cx="9.6" cy="15" rx="2.3" ry="3.1" className="eye" />
          <ellipse cx="18.4" cy="15" rx="2.3" ry="3.1" className="eye" />
        </g>
      </g>
    </g>
  )
}
