/** A football over the answers of a quiz, with the right one marked. */
export function NoteFootyThumbnail() {
  return (
    <g className="note-footy-thumbnail">
      <g className="other">
        <rect x="1" y="35.5" width="42" height="7.5" rx="3.2" className="answer" />
        <circle cx="8.2" cy="39.25" r="1.7" className="mark" />
        <rect x="14.5" y="38.2" width="15" height="2.1" rx="1.05" className="line" />
      </g>
      <g className="right">
        <rect x="1" y="26" width="42" height="7.5" rx="3.2" className="answer" />
        <path d="M5.5 29.8L7.6 31.8L11 28" className="mark" />
        <rect x="14.5" y="28.7" width="20" height="2.1" rx="1.05" className="line" />
      </g>
      <g className="ball">
        <g transform="translate(22 12)">
          <circle r="11.5" className="leather" />
          <path
            d="M0 -4.14L0 -8.05M3.94 -1.28L7.66 -2.49M2.43 3.35L4.73 6.51M-2.43 3.35L-4.73 6.51M-3.94 -1.28L-7.66 -2.49M3.3 -9.08L7.61 -5.95M9.65 0.34L8.01 5.4M2.66 9.29L-2.66 9.29M-8.01 5.4L-9.65 0.34M-7.61 -5.95L-3.3 -9.08"
            className="seams"
          />
          <path
            d="M0 -4.14L3.94 -1.28L2.43 3.35L-2.43 3.35L-3.94 -1.28ZM0 -8.05L3.3 -9.08L3.43 -11.22A11.5 11.5 0 0 0 -3.43 -11.22L-3.3 -9.08ZM7.66 -2.49L9.65 0.34L11.73 -0.2A11.5 11.5 0 0 0 9.61 -6.73L7.61 -5.95ZM4.73 6.51L2.66 9.29L3.82 11.09A11.5 11.5 0 0 0 9.37 7.06L8.01 5.4ZM-4.73 6.51L-8.01 5.4L-9.37 7.06A11.5 11.5 0 0 0 -3.82 11.09L-2.66 9.29ZM-7.66 -2.49L-7.61 -5.95L-9.61 -6.73A11.5 11.5 0 0 0 -11.73 -0.2L-9.65 0.34Z"
            className="patches"
          />
        </g>
      </g>
    </g>
  )
}
