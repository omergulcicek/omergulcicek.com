/** Styles inside a component: the paint between the brackets takes the color it is given. */
export function StyledComponentsThumbnail() {
  return (
    <g className="styled-components-thumbnail">
      <path d="M7 12L2 22L7 32M37 12L42 22L37 32" className="trace-paper" strokeWidth="4.2" />
      <path
        d="M22 5C26 12.5 32.5 18 32.5 26.5A10.5 10.5 0 0 1 11.5 26.5C11.5 18 18 12.5 22 5Z"
        className="paint"
      />
    </g>
  )
}
