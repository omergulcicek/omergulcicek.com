import type { ComponentProps } from "react"

/** Gitscout's mascot in the current color, as signed on every card. */
export function GitscoutIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 6 6" fill="currentColor" aria-hidden {...props}>
      <path fillRule="evenodd" d="M4 0h1v2h1v3H5v1H4V5H2v1H1V5H0V2h1V1h3zM1 3v1h1V3zM4 3v1h1V3z" />
    </svg>
  )
}
