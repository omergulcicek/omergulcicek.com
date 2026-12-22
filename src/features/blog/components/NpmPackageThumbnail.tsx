import { NpmIcon } from "@/components/shared/icons/npm"
import { ReactMarkIcon } from "@/features/blog/icons/react-mark"

/** A React component goes into an npm package. */
export function NpmPackageThumbnail() {
  return (
    <g className="npm-package-thumbnail">
      <g className="component">
        <ReactMarkIcon x="9" y="0" width="26" height="23" />
      </g>
      <path d="M5 22L0 15M39 22L44 15" className="trace-second" strokeWidth="3.6" />
      <rect
        x="4"
        y="20"
        width="36"
        height="23"
        rx="3"
        className="tone-accent trace-card"
        strokeWidth="2.6"
        paintOrder="stroke"
      />
      <rect x="15.5" y="25" width="13" height="13" className="tone-white" />
      <NpmIcon x="15" y="24.5" width="14" height="14" className="npm" />
    </g>
  )
}
