/** The calendar of the other two calendar notes, with a plus: subscribe to it. */
export function NoteCalendarSubscribeThumbnail() {
  return (
    <g className="note-calendar-subscribe-thumbnail">
      <rect y="1" width="42" height="38" rx="5" className="page" />
      <path d="M0 11V6A5 5 0 0 1 5 1H37A5 5 0 0 1 42 6V11Z" className="header" />
      <rect x="5.4" y="16" width="7.2" height="7.2" rx="2" className="day" />
      <rect x="17.4" y="16" width="7.2" height="7.2" rx="2" className="header" />
      <rect x="29.4" y="16" width="7.2" height="7.2" rx="2" className="day added" />
      <rect x="5.4" y="27" width="7.2" height="7.2" rx="2" className="day" />
      <rect x="17.4" y="27" width="7.2" height="7.2" rx="2" className="day" />
      <circle cx="35.5" cy="34.5" r="11.5" className="gap" />
      <circle cx="35.5" cy="34.5" r="9.6" className="badge" />
      <g transform="translate(35.5 34.5)">
        <path d="M0 -4.7V4.7M-4.7 0H4.7" className="plus" />
      </g>
    </g>
  )
}
