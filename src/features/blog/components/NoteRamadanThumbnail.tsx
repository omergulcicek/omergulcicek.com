/** The lantern's glass. Its halo is the same shape with a wider edge. */
const GLASS = "M-5 6.6H5L7 15L4.6 22H-4.6L-7 15Z"

/** A lantern that hangs from the crescent of Ramadan. */
export function NoteRamadanThumbnail() {
  return (
    <g className="note-ramadan-thumbnail">
      <path d="M27 3.2A20 20 0 1 0 38 33.5A16.5 16.5 0 1 1 27 3.2Z" className="crescent" />
      <g className="lantern">
        <path d="M30.5 5V14" className="cord" />
        <g transform="translate(30.5 13) scale(0.82)">
          <path d={GLASS} className="halo" />
          <path d="M-3.5 4C-3.5 1 -1.5 0 0 0S3.5 1 3.5 4Z" className="cap" />
          <path d={GLASS} className="glass" />
          <path d={GLASS} className="glow" />
          <path d="M-5 6.6L-7 15L-4.6 22M5 6.6L7 15L4.6 22M0 6.6V22" className="frame" />
          <rect x="-6" y="4" width="12" height="2.8" rx="1" className="rim" />
          <rect x="-6" y="21.6" width="12" height="3" rx="1" className="rim" />
        </g>
      </g>
      <path d="M27 3.2L30.5 5.5" className="hook" />
    </g>
  )
}
