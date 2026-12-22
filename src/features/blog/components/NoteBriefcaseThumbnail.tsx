/** A briefcase with the papers of a first job. */
export function NoteBriefcaseThumbnail() {
  return (
    <g className="note-briefcase-thumbnail">
      <g className="paper">
        <rect x="10" y="-1" width="24" height="26" rx="2.6" className="sheet" />
        <path d="M15.4 5H28.6M15.4 10H24" className="lines" />
      </g>
      <rect y="13" width="44" height="30" rx="5.5" className="case" />
      <path
        d="M0 18.5A5.5 5.5 0 0 1 5.5 13H38.5A5.5 5.5 0 0 1 44 18.5V24.6C36 29 8 29 0 24.6Z"
        className="flap"
      />
      <rect x="18.4" y="23" width="7.2" height="8" rx="2.2" className="clasp" />
    </g>
  )
}
