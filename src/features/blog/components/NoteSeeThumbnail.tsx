import { useId } from "react"

/** A closed eye, for a world where seeing is a sin. It opens for a moment while the row is hovered. */
export function NoteSeeThumbnail() {
  const id = useId()

  return (
    <g className="note-see-thumbnail">
      <clipPath id={`${id}-eye`}>
        <path d="M1 20C8 9 15 5 22 5S36 9 43 20C36 30 29 33.5 22 33.5S8 30 1 20Z" />
      </clipPath>
      <g clipPath={`url(#${id}-eye)`}>
        <rect width="44" height="44" className="white" />
        <circle cx="22" cy="20" r="9.6" className="iris" />
        <circle cx="22" cy="20" r="4.4" className="pupil" />
        {/* The lid's edge is below the eye at rest, so the closed eye is one plain shape. */}
        <g className="note-part lid" style={{ "--level": 0 }}>
          <path d="M-2 -22H46V41C38 36.5 30 35 22 35S6 36.5 -2 41Z" className="skin" />
          <path d="M-2 41C6 36.5 14 35 22 35S38 36.5 46 41" className="edge" />
        </g>
      </g>
      <path d="M1.5 20C8 29.5 15 33 22 33S36 29.5 42.5 20" className="lashes" />
      <path
        d="M8.2 29.6L5 34.4M17 33.6L15.6 40M27 33.6L28.4 40M35.8 29.6L39 34.4"
        className="lashes"
      />
    </g>
  )
}
