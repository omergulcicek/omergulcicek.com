/** The body and the foot both pieces share. */
function Stand() {
  return (
    <>
      <rect x="4.4" y="19.8" width="11.2" height="2.8" rx="1.2" />
      <path d="M7 23.6H13L15 33H5Z" />
      <rect x="1" y="34" width="18" height="6" rx="1.8" />
    </>
  )
}

/** The king and the queen of a chess set. The king stands still while the queen leans to him. */
export function NoteBlitzThumbnail() {
  return (
    <g className="note-blitz-thumbnail">
      <g className="king">
        <g transform="translate(1 3)">
          <path d="M8.5 0H11.5V2.6H14.4V5.6H11.5V9H8.5V5.6H5.6V2.6H8.5Z" />
          <path d="M2.6 12.6C2.6 9.4 5.8 8.4 10 8.4S17.4 9.4 17.4 12.6C17.4 15.4 14.6 16.6 14 18.8H6C5.4 16.6 2.6 15.4 2.6 12.6Z" />
          <Stand />
        </g>
      </g>
      <g className="queen">
        <g transform="translate(23 3)">
          <circle cx="2.2" cy="7.4" r="2" />
          <circle cx="10" cy="4.4" r="2.2" />
          <circle cx="17.8" cy="7.4" r="2" />
          <path d="M2.2 8.4L6.4 12.6L10 5.6L13.6 12.6L17.8 8.4L14.6 18.8H5.4Z" />
          <Stand />
        </g>
      </g>
    </g>
  )
}
