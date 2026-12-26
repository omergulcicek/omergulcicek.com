import zustandBear from "@/assets/zustand-bear.webp"

import { TanStackIcon } from "@/components/shared/icons/tanstack"
import { NuqsIcon } from "@/features/blog/icons/nuqs"

/** A library for each kind of state: the server's, the URL's and the client's. They draw together. */
export function ReactStateThumbnail() {
  return (
    <g className="react-state-thumbnail">
      <g className="part" style={{ "--level": 0, "--x": "1.4px", "--y": "0.8px" }}>
        <TanStackIcon x="1.4" y="-0.2" width="16.5" height="21.6" />
      </g>
      <g className="part" style={{ "--level": 0, "--x": "-1.4px", "--y": "0.8px" }}>
        <NuqsIcon x="20.8" y="-0.2" width="21.6" height="21.6" />
      </g>
      <g className="part" style={{ "--level": 0, "--x": "0px", "--y": "-1.3px" }}>
        {/* The bear is dark, so it gets a white disc like the other two marks have. */}
        <circle cx="20.6" cy="32.6" r="10.8" className="disc" />
        <image href={zustandBear} x="10.7" y="22.6" width="19.8" height="19.8" />
      </g>
    </g>
  )
}
