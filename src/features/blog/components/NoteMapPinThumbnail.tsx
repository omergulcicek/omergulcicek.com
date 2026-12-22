/** A map with one pin: a heart, for places kept in a personal list. */
export function NoteMapPinThumbnail() {
  return (
    <g className="note-map-pin-thumbnail">
      <path d="M0 19L22 25V45L0 39Z" className="land" />
      <path d="M44 19L22 25V45L44 39Z" className="land-shade" />
      <g transform="translate(22 33.5) scale(1.25)">
        <g className="pin">
          <path
            d="M0 0C-3 -6 -10 -10 -10 -18A10 10 0 0 1 10 -18C10 -10 3 -6 0 0Z"
            className="body"
          />
          <path
            d="M0 -11.8C-7.5 -16.8 -6 -22.6 -2.75 -22.6C-1.25 -22.6 -0.4 -21.7 0 -20.7C0.4 -21.7 1.25 -22.6 2.75 -22.6C6 -22.6 7.5 -16.8 0 -11.8Z"
            className="heart"
          />
        </g>
      </g>
    </g>
  )
}
