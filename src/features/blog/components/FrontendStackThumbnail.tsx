import { TypeScriptIcon } from "@/components/shared/icons/typescript"
import { ReactMarkIcon } from "@/features/blog/icons/react-mark"

/** The base of a frontend stack in 2025, React and TypeScript: they part and click together. */
export function FrontendStackThumbnail() {
  return (
    <g className="frontend-stack-thumbnail">
      <g className="part react" style={{ "--level": 0, "--x": "-2.5px", "--y": "-2.5px" }}>
        <ReactMarkIcon x="-1" y="0" width="33" height="29.4" />
      </g>
      <g className="part" style={{ "--level": 0, "--x": "2.5px", "--y": "2.5px" }}>
        <rect x="19.5" y="19.5" width="26" height="26" rx="4" className="tone-card" />
        <TypeScriptIcon x="22" y="22" width="22" height="22" />
      </g>
    </g>
  )
}
