/** An empty head in the light of a phone. */
export function NoteScreenLightThumbnail() {
  return (
    <g className="note-screen-light-thumbnail">
      <g className="phone">
        <path d="M36.4 17.6L16 7V40L34.6 33.4Z" className="beam" />
        <g transform="rotate(7 41 26)">
          <rect x="37.4" y="15" width="8" height="22" rx="2.4" className="body" />
          <rect x="37.4" y="17" width="3.2" height="18" rx="1.4" className="screen" />
        </g>
      </g>
      <g transform="translate(-1.6 2.8) scale(0.92)">
        <path
          d="M6 43C7 39 7 35.6 5.2 32C1.8 28 0.4 22.6 1 17C2 7.6 9 1.5 17.4 1.5C25.4 1.5 30.4 6.8 30.6 13.6C30.6 15.4 30.2 16.6 30.8 18L34 23C34.7 24.2 34.2 25.2 33 25.4L31.2 25.8V30.8C31.2 34 29.4 35.6 26.4 35.6H22.4C22 38 22.4 40.6 23.4 43Z"
          className="head"
        />
        <ellipse cx="14.8" cy="14.8" rx="9" ry="8.4" className="nothing" />
      </g>
    </g>
  )
}
