/** A cinema seat and a wheelchair next to each other, for a film about two friends side by side. */
export function NoteCinemaSeatsThumbnail() {
  return (
    <g className="note-cinema-seats-thumbnail" transform="translate(1.8 1.4) scale(0.92)">
      <rect x="1" y="3" width="14" height="38" rx="5" className="red" />
      <rect x="-2" y="20" width="5.4" height="18" rx="2.7" className="arm" />
      <rect x="12.6" y="20" width="5.4" height="18" rx="2.7" className="arm" />
      <g className="chair">
        <path d="M22 8H27.4" className="tube" />
        <path d="M40.4 23L42.6 38H45.4" className="tube" />
        <path d="M27.4 9.4V21.6H38.8" className="blue" />
        <circle cx="30.4" cy="32.8" r="7.6" className="wheel" />
      </g>
    </g>
  )
}
