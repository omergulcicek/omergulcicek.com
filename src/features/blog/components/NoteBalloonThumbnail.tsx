const ROCK = "M-9 0C-7.4 -5 -5.4 -13 -3.8 -23H3.8C5.4 -13 7.4 -5 9 0Z"
const CAP = "M-6.2 -21.6C-6 -25.4 -3 -31 0 -31S6 -25.4 6.2 -21.6C3 -20.2 -3 -20.2 -6.2 -21.6Z"

/** A hot air balloon over the fairy chimneys of Cappadocia. */
export function NoteBalloonThumbnail() {
  return (
    <g className="note-balloon-thumbnail" transform="translate(1.6 1.6) scale(0.94)">
      <g transform="translate(24 44) scale(0.8)">
        <path d={ROCK} className="far-rock" />
        <path d={CAP} className="cap" />
      </g>
      <g transform="translate(39 44) scale(0.5)">
        <path d={ROCK} className="rock" />
        <path d={CAP} className="cap" />
      </g>
      <g transform="translate(8 44) scale(1.2)">
        <path d={ROCK} className="rock" />
        <path d={CAP} className="cap" />
        <path d="M-2 -8V-11.4A2 2 0 0 1 2 -11.4V-8Z" className="door" />
      </g>
      <g transform="translate(33 6.5) scale(0.74)">
        <g className="balloon">
          <path d="M-3 11L-2.4 17M3 11L2.4 17" className="rope" />
          <path d="M0 14C-4 10 -12 5 -12 -3A12 12 0 0 1 12 -3C12 5 4 10 0 14Z" className="yellow" />
          <path
            d="M0 14C-2 10 -6.5 5 -6.5 -3S-3 -15 0 -15S6.5 -11 6.5 -3S2 10 0 14Z"
            className="blue"
          />
          <path
            d="M0 14C-1 10 -2.2 5 -2.2 -3S-1 -15 0 -15S2.2 -11 2.2 -3S1 10 0 14Z"
            className="white"
          />
          <rect x="-3.4" y="16.5" width="6.8" height="5" rx="1.4" className="basket" />
        </g>
      </g>
    </g>
  )
}
