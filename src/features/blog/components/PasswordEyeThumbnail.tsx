/** A show and hide button: the line over the eye draws back, then crosses it out again. */
export function PasswordEyeThumbnail() {
  return (
    <g className="password-eye-thumbnail">
      <path
        d="M1 17C7 7 14 3 22 3S37 7 43 17C37 27 30 31 22 31S7 27 1 17Z"
        className="tone-paper"
      />
      <circle cx="22" cy="17" r="8" className="tone-accent" />
      <circle cx="22" cy="17" r="3.4" className="tone-dark" />
      <path d="M9 31L35 3" pathLength="1" className="line trace-card" strokeWidth="8.5" />
      <path d="M9 31L35 3" pathLength="1" className="line trace-second" strokeWidth="3.6" />
      <circle cx="8" cy="41" r="2.8" className="tone-gray" />
      <circle cx="17.3" cy="41" r="2.8" className="tone-gray" />
      <circle cx="26.6" cy="41" r="2.8" className="tone-gray" />
      <circle cx="36" cy="41" r="2.8" className="tone-gray" />
    </g>
  )
}
