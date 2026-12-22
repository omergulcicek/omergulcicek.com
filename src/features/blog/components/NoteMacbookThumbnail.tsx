/** An open MacBook with a colorful wallpaper. */
export function NoteMacbookThumbnail() {
  return (
    <g className="note-macbook-thumbnail">
      <g transform="translate(22 33)">
        <g className="lid">
          <rect x="-19" y="-28" width="38" height="29" rx="4" className="case" />
          <path
            d="M-16.4 -23.4A2 2 0 0 1 -14.4 -25.4H14.4A2 2 0 0 1 16.4 -23.4V-3H-16.4Z"
            className="violet"
          />
          <path d="M-16.4 -11C-8 -20 -2 -6 16.4 -18V-3H-16.4Z" className="pink" />
          <path d="M-16.4 -3C-8 -12 4 -1 16.4 -10V-3Z" className="orange" />
        </g>
      </g>
      <path d="M-2 33H46V35A4 4 0 0 1 42 39H2A4 4 0 0 1 -2 35Z" className="base" />
      <path
        d="M16.5 33H27.5C27.5 34.8 26.6 35.8 25 35.8H19C17.4 35.8 16.5 34.8 16.5 33Z"
        className="notch"
      />
    </g>
  )
}
