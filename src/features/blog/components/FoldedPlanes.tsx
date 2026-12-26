import { useId } from "react"
import type { ReactNode } from "react"

type FoldedPlanesProps = {
  /** The plane in shade, going from the deep color to the product's own. */
  back: string
  /** The plane in light. It covers an edge of the back one and drops a shadow on it. */
  front?: string
  /** What lies on the back plane, under the shadow. */
  children?: ReactNode
}

/** Two planes folded over each other, built the way ViraStack's own mark is. */
export function FoldedPlanes({ back, front, children }: FoldedPlanesProps) {
  const id = useId()

  return (
    <g strokeWidth="2.2" strokeLinejoin="round">
      <defs>
        <linearGradient id={`${id}-back`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" className="fold-deep" />
          <stop offset="1" className="fold-accent" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <path d={back} />
        </clipPath>
        <filter id={`${id}-shadow`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="1.3" />
        </filter>
      </defs>
      <path d={back} fill={`url(#${id}-back)`} stroke={`url(#${id}-back)`} />
      {children}
      {front && (
        <>
          <g clipPath={`url(#${id}-clip)`}>
            <path
              d={front}
              transform="translate(2.4 1)"
              fill="#000"
              filter={`url(#${id}-shadow)`}
              opacity="0.4"
            />
          </g>
          <path d={front} className="tone-accent trace-accent" />
        </>
      )}
    </g>
  )
}
