/** A white business card on top of its blue back. */
export function NoteBusinessCardThumbnail() {
  return (
    <g className="note-business-card-thumbnail">
      <g transform="translate(6 32) rotate(-9)">
        <g className="back">
          <rect x="-2" y="-28" width="40" height="26" rx="3.4" className="blue" />
        </g>
      </g>
      <g transform="rotate(4 22 28)">
        <rect x="-1" y="14" width="43" height="28" rx="3.4" className="front" />
        <circle cx="8.6" cy="24" r="4.4" className="blue" />
        <path d="M18 21.6H34M18 27H28M5.6 35.4H20" className="lines" />
      </g>
    </g>
  )
}
