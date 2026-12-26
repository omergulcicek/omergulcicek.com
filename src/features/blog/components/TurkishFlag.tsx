import { useId } from "react"

const FLAG = { width: 31.5, height: 21 }

/** The waving flag is cut into strips, from the hoist to the free end. */
const STRIP_WIDTH = FLAG.width / 16
const STRIPS = Array.from({ length: 16 }, (_, index) => index)

/**
 * The flag of Türkiye, 31.5 by 21, from Wikimedia Commons (public domain). It waves while its
 * thumbnail plays.
 */
export function TurkishFlag() {
  const id = useId()

  return (
    <g className="turkish-flag">
      <defs>
        <g id={`${id}-flag`} transform="scale(0.00035) translate(0 30000)">
          <path fill="#e30a17" d="m0-30000h90000v60000H0z" />
          <path
            fill="#fff"
            d="m41750 0 13568-4408-8386 11541V-7133l8386 11541zm925 8021a15000 15000 0 1 1 0-16042 12000 12000 0 1 0 0 16042z"
          />
        </g>
        {STRIPS.map((strip) => (
          <clipPath key={strip} id={`${id}-strip-${strip}`}>
            {/* Wider than its share: the next strip covers the rest, and no gap opens. */}
            <rect
              x={strip * STRIP_WIDTH}
              width={strip === STRIPS.length - 1 ? STRIP_WIDTH : STRIP_WIDTH + 1.5}
              height={FLAG.height}
            />
          </clipPath>
        ))}
      </defs>
      <use href={`#${id}-flag`} className="still" />
      {/* Takes the place of the still flag while it waves, so no seam shows at rest. */}
      <g className="waving">
        {STRIPS.map((strip) => (
          <g key={strip} className="strip" style={{ "--level": (strip * 2) / 15 }}>
            <g clipPath={`url(#${id}-strip-${strip})`}>
              <use href={`#${id}-flag`} />
              <rect {...FLAG} className="shade" />
            </g>
          </g>
        ))}
      </g>
    </g>
  )
}
