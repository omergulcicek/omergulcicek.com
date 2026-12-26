/** `srcset`: one picture steps through the three sizes it is saved in. */
export function SrcsetThumbnail() {
  return (
    <g className="srcset-thumbnail">
      <path
        d="M1.500 12V5.500A4 4 0 0 1 5.5 1.5H38.500A4 4 0 0 1 42.5 5.5V38.500A4 4 0 0 1 38.5 42.5H32"
        className="trace-ink"
        strokeWidth="2.8"
      />
      <path
        d="M1.500 21V16A4 4 0 0 1 5.5 12H28A4 4 0 0 1 32 16V38.500A4 4 0 0 1 28 42.5H22"
        className="trace-gray"
        strokeWidth="2.8"
      />
      <g className="picture">
        <rect x="0" y="21" width="23" height="23" rx="4" className="tone-accent" />
        <circle cx="7" cy="28.5" r="2.8" className="tone-paper" />
        <path d="M2 41L9.500 33L13 36.5L16.500 31.5L21 41Z" className="tone-paper" />
      </g>
    </g>
  )
}
