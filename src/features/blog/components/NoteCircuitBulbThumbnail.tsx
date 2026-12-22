/** A light bulb with a circuit for its filament. */
export function NoteCircuitBulbThumbnail() {
  return (
    <g className="note-circuit-bulb-thumbnail">
      <path
        d="M22 -2A16.5 16.5 0 0 1 31.4 28.2C29.8 29.4 29.2 31 29.2 33H14.8C14.8 31 14.2 29.4 12.6 28.2A16.5 16.5 0 0 1 22 -2Z"
        className="glass"
      />
      <path d="M17.6 33V23L13.6 18M26.4 33V23L30.4 18M22 33V13" className="circuit" />
      <path d="M13.6 17V17.01M30.4 17V17.01M22 11V11.01" className="nodes" />
      <path d="M17 37.4H27M19 42.6H25" className="screw" />
    </g>
  )
}
