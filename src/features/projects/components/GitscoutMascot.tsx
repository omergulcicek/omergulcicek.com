/** Gitscout's own mark, one unit per block. */
const BODY = "M4 0h1v2h1v3H5v1H4V5H2v1H1V5H0V2h1V1h3z"
const EYES = "M1 3h1v1H1zM4 3h1v1H4z"
/** The light falls from above, as on the cards. */
const LIGHT = "M4 0h1v.2H4zM1 1h3v.2H1zM0 2h1v.2H0zM5 2h1v.2H5z"
const SHADE = "M0 4.8h1V5H0zM2 4.8h2V5H2zM5 4.8h1V5H5zM1 5.8h1V6H1zM4 5.8h1V6H4z"

/** The mascot of the cover. `useGitscoutScene` makes it hop, and shows its lids when it blinks. */
export function GitscoutMascot() {
  return (
    <svg data-part="hero" viewBox="0 0 6 6" shapeRendering="crispEdges" className="gitscout-mascot">
      <path d={BODY} fill="#edc04a" />
      <path d={EYES} fill="#1c1608" />
      <path d={LIGHT} fill="#ffeaa0" />
      <path d={SHADE} fill="#a87814" />
      <path data-part="lids" d={EYES} fill="#d3a637" opacity={0} />
    </svg>
  )
}
