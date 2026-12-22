import { useId } from "react"

import { ArastaNeighbors } from "@/features/projects/components/ArastaNeighbors"
import { ArastaShop } from "@/features/projects/components/ArastaShop"
import { shade } from "@/features/projects/helpers/arasta-paint"
import * as m from "@/paraglide/messages.js"

/** An empty lot on the street gets its shop, part by part. Then night falls and the windows light up. */
export function ArastaCover() {
  const id = useId()

  return (
    <div className="project-cover">
      <svg className="project-cover-art arasta-cover" viewBox="0 0 480 360">
        <defs>
          <linearGradient id={`${id}-dusk`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b3560" />
            <stop offset="0.45" stopColor="#625780" />
            <stop offset="0.8" stopColor="#c98672" />
          </linearGradient>
          <radialGradient id={`${id}-glow`}>
            <stop offset="0" stopColor="#ffd977" stopOpacity="0.6" />
            <stop offset="1" stopColor="#ffd977" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}-pool`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd08a" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffd08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g stroke="none">
          <rect width="480" height="322" fill={`url(#${id}-dusk)`} />
          <rect className="arasta-night" width="480" height="322" fill="#1b2340" />
          <g className="arasta-night" fill="#fff6d8">
            <path d="M138 24Q138 30 144 30Q138 30 138 36Q138 30 132 30Q138 30 138 24ZM336 40Q336 47 343 47Q336 47 336 54Q336 47 329 47Q336 47 336 40ZM254 22Q254 27 259 27Q254 27 254 32Q254 27 249 27Q254 27 254 22Z" />
            <path d="M24 38h2v2h-2ZM168 66h2v2h-2ZM306 20h2v2h-2ZM350 84h2v2h-2ZM128 104h2v2h-2ZM232 60h2v2h-2ZM344 128h2v2h-2ZM60 14h2v2h-2Z" />
          </g>
          <circle className="arasta-moon" cx="196" cy="42" r="15" fill="#fbeecb" />
          <path d="M0 262Q90 214 210 252Q340 206 480 250V322H0Z" fill={shade("#7f9a86")} />
          <path d="M0 292Q130 250 260 286Q370 256 480 284V322H0Z" fill={shade("#648468")} />
        </g>

        <rect y="322" width="480" height="40" fill={shade("#8f8b86")} stroke="none" />
        <path d="M0 322H480" strokeWidth="2.5" />
        <path
          className="arasta-pool"
          d="M160 323.250H264L300 360H124Z"
          fill={`url(#${id}-pool)`}
          stroke="none"
        />

        <ArastaNeighbors />

        <g className="arasta-lot">
          <rect x="156" y="230" width="168" height="91" rx="3" />
          <text x="240" y="272">
            {m.project_arasta_empty_lot()}
          </text>
          <rect x="230" y="283" width="20" height="18" rx="2" className="arasta-lot-plate" />
          <text x="240" y="296.500" className="arasta-lot-number">
            1
          </text>
        </g>

        <g className="arasta-own" transform="translate(148 322)">
          <ArastaShop />
        </g>

        <g transform="translate(349 322)">
          <circle
            className="arasta-night"
            cy="-92"
            r="46"
            fill={`url(#${id}-glow)`}
            stroke="none"
          />
          <path d="M0 0V-80M-6 0H6" strokeWidth="4" />
          <path className="arasta-glass" style={{ "--level": 0 }} d="M-7-98H7L5-80H-5Z" />
          <path d="M-9-98L0-107L9-98Z" fill="#1c1c1a" />
        </g>
      </svg>
    </div>
  )
}
