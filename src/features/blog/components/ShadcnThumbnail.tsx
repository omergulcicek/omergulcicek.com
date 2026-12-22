/** shadcn/ui's official mark on a tile: its two strokes slide along their diagonal. */
export function ShadcnThumbnail() {
  return (
    <g className="shadcn-thumbnail">
      <rect x="2" y="2" width="40" height="40" rx="9" className="tone-paper" />
      <g transform="translate(6 6) scale(0.125)" className="tone-line" strokeWidth="25">
        <path d="M208 128L128 208" className="short" />
        <path d="M192 40L40 192" className="long" />
      </g>
    </g>
  )
}
