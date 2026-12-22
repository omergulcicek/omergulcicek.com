/** `attr()` returns real sizes now: the box between the attribute brackets follows their value. */
export function CssAttrThumbnail() {
  return (
    <g className="css-attr-thumbnail">
      <path d="M10 5H3V39H10" className="open trace-paper" strokeWidth="4" />
      <path d="M34 5H41V39H34" className="close trace-paper" strokeWidth="4" />
      <rect x="11" y="11" width="22" height="22" rx="5" className="box tone-accent" />
    </g>
  )
}
