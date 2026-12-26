import { NextjsIcon } from "@/components/shared/icons/nextjs"

/** Next.js 16 with Turbopack: the logo lunges ahead of its speed lines. */
export function NextTurboThumbnail() {
  return (
    <g className="next-turbo-thumbnail">
      <g className="lines">
        <path d="M4 12H9" className="trace-accent" strokeWidth="3.4" />
        <path d="M0 22H6" className="trace-paper" strokeWidth="3.4" />
        <path d="M4 32H9" className="trace-second" strokeWidth="3.4" />
      </g>
      <g className="logo">
        <circle cx="27.5" cy="22" r="16.2" className="trace-paper" strokeWidth="1.6" />
        <NextjsIcon x="12" y="6.5" width="31" height="31" />
      </g>
    </g>
  )
}
