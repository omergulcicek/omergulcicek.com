/** A sailboat on a turquoise sea. */
export function NoteSailboatThumbnail() {
  return (
    <g className="note-sailboat-thumbnail">
      <g transform="translate(22 33.6)">
        <g className="boat">
          <path d="M-2 -35V-6H-18C-18 -16 -11 -28 -2 -35Z" className="sail" />
          <path d="M2 -29C11 -23 16 -15 16 -6H2Z" className="sail-shade" />
          <path d="M-20 -3H20C18 3 14 6 8 6H-8C-14 6 -18 3 -20 -3Z" className="hull" />
        </g>
      </g>
      <path
        d="M-1 38C4 34 9 34 14 38S24 42 29 38S39 34 45 38V44A3 3 0 0 1 42 47H2A3 3 0 0 1 -1 44Z"
        className="sea"
      />
    </g>
  )
}
