const LETTER = "M11 6H33V11.4H17V14.4H33V19.6H17V22.6H33V28H11Z"

/** The chart of an eye test. Its letter is seen double, then sharp. */
export function NoteEyeChartThumbnail() {
  return (
    <g className="note-eye-chart-thumbnail">
      <rect x="3" width="38" height="44" rx="5" className="card" />
      <path d={LETTER} className="letter ghost-left" />
      <path d={LETTER} className="letter ghost-right" />
      <path d={LETTER} className="letter sharp" />
      <path d="M13 36H15M21 36H23M29 36H31" className="small-letters" />
    </g>
  )
}
