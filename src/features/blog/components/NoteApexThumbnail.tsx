import { useId } from "react"

/** A sharp peak with one climber on its ridge. */
export function NoteApexThumbnail() {
  const id = useId()

  return (
    <g className="note-apex-thumbnail">
      <clipPath id={`${id}-ground`}>
        <rect y="-10" width="44" height="53" rx="2" />
      </clipPath>
      {/* The mountain runs past the ground, so no gap opens below it while it rises. */}
      <g clipPath={`url(#${id}-ground)`}>
        <g className="note-part peak" style={{ "--level": 0 }}>
          <path d="M27 3L42.5 41.5V52H1.5V41.5Z" className="light" />
          <path d="M27 3L42.5 41.5V52H21V41.5L26 30.5L22 23L28 15Z" className="shade" />
          <path d="M27 3L32.6 17L29 14.6L26.4 18.6L22.6 15L17.4 17.4Z" className="snow" />
          <g className="note-part climber" style={{ "--level": 1 }}>
            <g transform="translate(10.5 26.5) rotate(-57) scale(1.2)">
              <path
                d="M7.5 -4.6L1 -4.2L-1.2 -1.2L-5 -1.4M1 -4.2L3.6 -0.6M7.5 -4.6L12.6 -0.8"
                className="limbs"
              />
              <circle cx="11" cy="-6.6" r="2.7" className="head" />
              <rect x="1.6" y="-9.4" width="5.8" height="3.8" rx="1.4" className="pack" />
            </g>
          </g>
        </g>
      </g>
    </g>
  )
}
