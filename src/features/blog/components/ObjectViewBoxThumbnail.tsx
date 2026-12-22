import { useId } from "react"

/** `object-view-box`: the crop marks close in from the whole picture to a part of it. */
export function ObjectViewBoxThumbnail() {
  const id = useId()

  return (
    <g className="object-view-box-thumbnail">
      <clipPath id={id}>
        <rect y="4" width="44" height="36" rx="5" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <path d="M0 4H44V40H0Z" className="tone-accent" />
        <circle cx="10" cy="13" r="4" className="tone-paper" />
        <path d="M-4 40L14 22L22 30L30 18L50 40Z" className="tone-second" />
        <path fillRule="evenodd" d="M0 4H44V40H0ZM17 12V35H40V12Z" className="shade" />
      </g>
      <path
        d="M17 18V12H23"
        className="corner trace-white"
        strokeWidth="3"
        style={{ "--x": "-15px", "--y": "-6px" }}
      />
      <path
        d="M34 12H40V18"
        className="corner trace-white"
        strokeWidth="3"
        style={{ "--x": "2px", "--y": "-6px" }}
      />
      <path
        d="M17 29V35H23"
        className="corner trace-white"
        strokeWidth="3"
        style={{ "--x": "-15px", "--y": "3px" }}
      />
      <path
        d="M34 35H40V29"
        className="corner trace-white"
        strokeWidth="3"
        style={{ "--x": "2px", "--y": "3px" }}
      />
    </g>
  )
}
