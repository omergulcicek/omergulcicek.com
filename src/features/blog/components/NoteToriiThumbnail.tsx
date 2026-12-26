/** The sun in the gate of a torii. */
export function NoteToriiThumbnail() {
  return (
    <g className="note-torii-thumbnail">
      <circle cx="22" cy="30" r="7.4" className="sun" />
      <path
        d="M6.4 8H11.8V43H6.4ZM32.2 8H37.6V43H32.2ZM2 16.6H42V21.4H2ZM19.6 9H24.4V17H19.6Z"
        className="gate"
      />
      <path d="M-1 4.4C9 7 35 7 45 4.4L43.6 10.4C35 11.8 9 11.8 0.4 10.4Z" className="gate" />
      <path d="M-2 1C8 4.4 36 4.4 46 1L45 5.4C36 8.2 8 8.2 -1 5.4Z" className="roof" />
    </g>
  )
}
