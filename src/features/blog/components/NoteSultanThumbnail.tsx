/** Mehmed the Conqueror in profile, drawn after the portrait by Gentile Bellini. */
export function NoteSultanThumbnail() {
  return (
    <g className="note-sultan-thumbnail" transform="translate(0.4 5.6) scale(0.93)">
      <path
        d="M0 38C0 34 5 32.4 12 28.4L29 19C38 21 45 27 46 36V38A3.5 3.5 0 0 1 42.5 41.5H3.5A3.5 3.5 0 0 1 0 38Z"
        className="kaftan"
      />
      <path
        d="M12 10L11.4 15.2C11.7 16.6 10.4 18.2 9.4 20.6C8.7 22.4 8.6 23.6 9.6 24C10.5 24.3 11.4 24 12 24L12.6 28L19.4 33L31 21V10Z"
        className="skin"
      />
      <path
        d="M21.4 13C21.8 18 20 21 17 21.8C15 22.3 13.4 22.4 11.8 23.8C10.4 25 10.2 27.4 10.4 29C10.8 32.4 13.4 33.6 16 33.2C22 32.4 26 27 26 20V13Z"
        className="hair"
      />
      <circle cx="14.6" cy="17" r="1.5" className="hair" />
      <path d="M17.4 1C18 -3.6 20.8 -6.4 24.2 -6.4C27.4 -6.4 29.2 -4 29.4 0Z" className="kaftan" />
      <path
        d="M6 5.4C5.8 0.8 10.6 -1.8 16.8 -1.4C22 -4 29.4 -4.4 33.2 -1.2C37.8 2.6 38.4 8.4 36.8 12.6C35.4 16.8 32.8 19.2 29.8 18.8C25.6 18.2 23.6 14.8 19.6 14C15.6 13.2 12.2 14.2 9.4 12.6C7 11.2 6.2 8.6 6 5.4Z"
        className="turban"
      />
      <path d="M14 8.6C21 8.6 28 5.4 32 0.6M24.6 13C29.6 12.6 33.6 9.8 35.8 6" className="fold" />
      <g transform="translate(11.6 5.8)">
        <path d="M0 0C-6.4 -2 -10.6 -7.4 -9.6 -14.4C-3 -13 1.4 -7 0 0Z" className="plume" />
        <circle r="3" className="gold" />
      </g>
    </g>
  )
}
