import zustandBear from "@/assets/zustand-bear.webp"

import { ReactMarkIcon } from "@/features/blog/icons/react-mark"

/** Zustand's bear inside React. */
export function ZustandContextThumbnail() {
  return (
    <g className="zustand-context-thumbnail">
      <ReactMarkIcon x="-1" y="1.5" width="46" height="41" />
      <g className="part" style={{ "--level": 0, "--y": "-3px", "--tilt": "-8deg" }}>
        <circle
          cx="22"
          cy="22"
          r="11.2"
          className="tone-white trace-card"
          strokeWidth="2.4"
          paintOrder="stroke"
        />
        <image href={zustandBear} x="11.76" y="11.65" width="20.47" height="20.47" />
      </g>
    </g>
  )
}
