/** A chess queen on an old television: a series about chess. */
export function NoteQueenTvThumbnail() {
  return (
    <g className="note-queen-tv-thumbnail">
      <path d="M14.6 -1.4L22 6L29.4 -1.4" className="antenna" />
      <rect x="-1" y="5" width="46" height="38" rx="7" className="set" />
      <rect x="3.6" y="9.6" width="31" height="28.8" rx="4.4" className="screen" />
      <path d="M39.8 15.4V15.41M39.8 22.4V22.41" className="knobs" />
      <g transform="translate(19 38.4)">
        <g className="queen">
          <circle cx="-7.8" cy="-20" r="2" />
          <circle cy="-22.4" r="2.1" />
          <circle cx="7.8" cy="-20" r="2" />
          <path d="M-7.8 -19.4L-3.8 -16.4L0 -21.4L3.8 -16.4L7.8 -19.4L4.8 -12.4H-4.8Z" />
          <path d="M-2.6 -11H2.6L4.4 -4.8H-4.4Z" />
          <rect x="-7.4" y="-3.6" width="14.8" height="3.6" rx="1.2" />
        </g>
      </g>
    </g>
  )
}
