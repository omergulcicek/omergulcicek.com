import type { ReactNode } from "react"

const TICKET =
  "M2 0H33A2.5 2.5 0 0 0 38 0H46A2 2 0 0 1 48 2V20A2 2 0 0 1 46 22H38A2.5 2.5 0 0 0 33 22H2A2 2 0 0 1 0 20V2A2 2 0 0 1 2 0Z"

const QUEEN =
  "M14 20L9.6 8.5L13.6 11.8L14.8 6.6L18 10.4L20 5.4L22 10.4L25.2 6.6L26.4 11.8L30.4 8.5L26 20H27.6A1.2 1.2 0 0 1 27.6 22.6H25.2C25.4 31 26.6 36.5 29.4 40.5H30.4A1.5 1.5 0 0 1 30.4 43.5C32.4 45 33.5 47 33.5 50A2 2 0 0 1 31.5 52H8.5A2 2 0 0 1 6.5 50C6.5 47 7.6 45 9.6 43.5A1.5 1.5 0 0 1 9.6 40.5H10.6C13.4 36.5 14.6 31 14.8 22.6H12.4A1.2 1.2 0 0 1 12.4 20H14Z"

const PAWN =
  "M43 24A5.6 5.6 0 0 1 46.6 33.8H47.8A1.1 1.1 0 0 1 47.8 36.2H46.4C46.6 40 47.4 42.4 49 44.2A1.2 1.2 0 0 1 49.4 46.4C50.8 47.4 51.5 48.6 51.5 50.4A1.6 1.6 0 0 1 49.9 52H36.1A1.6 1.6 0 0 1 34.5 50.4C34.5 48.6 35.2 47.4 36.6 46.4A1.2 1.2 0 0 1 37 44.2C38.6 42.4 39.4 40 39.6 36.2H38.2A1.1 1.1 0 0 1 38.2 33.8H39.4A5.6 5.6 0 0 1 43 24Z"

const BALLOON =
  "M28 1C40 1 48 9.5 48 19.5C48 28.5 39 35 33 41.5H23C17 35 8 28.5 8 19.5C8 9.5 16 1 28 1Z"

/** The balloon's seams, closer together at the sides. */
const BALLOON_SEAMS = [4, 11.5, 17]
  .map(
    (reach) =>
      `M28 0.5C${28 - reach * 1.2} 5 ${28 - reach * 1.3} 26 ${28 - reach * 0.25} 42M28 0.5C${28 + reach * 1.2} 5 ${28 + reach * 1.3} 26 ${28 + reach * 0.25} 42`
  )
  .join("")

/** The sky of Cappadocia at sunrise, from the top of the balloon down to the valley. */
const SUNRISE = [
  { y: -6, color: "oklch(0.47 0.075 330)" },
  { y: 7, color: "oklch(0.62 0.095 5)" },
  { y: 14, color: "oklch(0.74 0.105 40)" },
  { y: 21, color: "oklch(0.87 0.075 75)" }
]

/** Fairy chimneys: cones of pale rock under dark caps. */
const CHIMNEYS =
  "M7 43L13.2 25H15.8L20 35L23.4 19.5H26.6L31 34L34.4 23.5H37.4L42 33L43.2 28.5H45.6L50 43Z"
const CHIMNEY_CAPS =
  "M11.8 25.6L14.5 21.2L17.2 25.6ZM21.8 20.2L25 14.8L28.2 20.2ZM32.9 24.2L35.9 19.4L38.9 24.2ZM42 29L44.4 25.2L46.8 29Z"

const TEA_GLASS =
  "M21.5 1C21.5 8 25 10.5 25 15.5C25 20 20.5 22 20.5 28C20.5 34 24 38 26 38H34C36 38 39.5 34 39.5 28C39.5 22 35 20 35 15.5C35 10.5 38.5 8 38.5 1Z"

const TEA =
  "M22.9 6.5C24 9.5 25.8 12 25.8 15.5C25.8 20.4 21.4 22.4 21.4 28C21.4 33 24.4 36.6 26.4 36.6H33.6C35.6 36.6 38.6 33 38.6 28C38.6 22.4 34.2 20.4 34.2 15.5C34.2 12 36 9.5 37.1 6.5Z"

/**
 * What the notes are about, as real objects in a 56 by 56 box, lit from the top left: two cinema
 * tickets, a book, the queen and the pawn of "The Queen's Gambit", the first day of the year, a
 * balloon of Cappadocia, and the paper with a glass of tea for the notes on what goes on in Türkiye.
 * Phones show the first four. `strip-*` marks the part that moves.
 */
export const NOTES_STRIP_ITEMS: readonly { name: string; drawing: ReactNode }[] = [
  {
    name: "tickets",
    drawing: (
      <>
        <defs>
          <linearGradient id="notes-strip-ticket" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="oklch(0.93 0.035 85)" />
            <stop offset="1" stopColor="oklch(0.83 0.05 80)" />
          </linearGradient>
          <linearGradient id="notes-strip-ticket-behind" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="oklch(0.84 0.05 82)" />
            <stop offset="1" stopColor="oklch(0.62 0.055 75)" />
          </linearGradient>
        </defs>
        <g className="strip-ticket">
          <g transform="translate(6 10) rotate(-16 24 11)">
            <path d={TICKET} fill="url(#notes-strip-ticket-behind)" />
            <path d="M35.5 3V19" stroke="oklch(0.45 0.04 70)" strokeDasharray="1.5 1.5" />
          </g>
        </g>
        <g transform="translate(4 23) rotate(7 24 11)">
          <path d={TICKET} transform="translate(0.4 0.9)" fill="oklch(0.58 0.05 75)" />
          <path d={TICKET} fill="url(#notes-strip-ticket)" />
          <rect x="3" y="3" width="28" height="16" rx="1" fill="oklch(0.47 0.14 25)" />
          <path
            d="M17 5.8L18.6 9.1L22.2 9.6L19.6 12.1L20.2 15.7L17 14L13.8 15.7L14.4 12.1L11.8 9.6L15.4 9.1Z"
            fill="oklch(0.9 0.04 85)"
          />
          <path
            d="M35.5 3.5V19"
            stroke="oklch(0.5 0.05 70)"
            strokeWidth="0.8"
            strokeDasharray="1.5 1.5"
          />
          <path
            d="M39 5H45M39 7H45M39 8.5H45M39 11H45M39 12.5H45M39 15H45M39 17H45"
            stroke="oklch(0.3 0.02 60)"
            strokeWidth="0.9"
          />
        </g>
      </>
    )
  },
  {
    name: "book",
    drawing: (
      <>
        <defs>
          <linearGradient id="notes-strip-cover" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="oklch(0.5 0.085 245)" />
            <stop offset="1" stopColor="oklch(0.33 0.07 252)" />
          </linearGradient>
          <linearGradient id="notes-strip-spine">
            <stop offset="0" stopColor="oklch(0.26 0.055 252)" />
            <stop offset="0.45" stopColor="oklch(0.57 0.085 243)" />
            <stop offset="1" stopColor="oklch(0.28 0.06 252)" />
          </linearGradient>
        </defs>
        <path
          className="strip-ribbon"
          d="M32 48H35.5V56L33.75 54.3L32 56Z"
          fill="oklch(0.6 0.17 28)"
        />
        <path d="M12 3H43L47 6V52H16L12 50Z" fill="oklch(0.25 0.05 252)" />
        <path d="M42 4.5L46 7V50.5L42 49Z" fill="oklch(0.9 0.025 85)" />
        <path d="M43.3 5.5V49.5M44.6 6.3V50" stroke="oklch(0.72 0.03 80)" strokeWidth="0.5" />
        <rect x="8" y="3" width="35" height="47" rx="1.5" fill="url(#notes-strip-cover)" />
        <path
          d="M9.5 3H15V50H9.5A1.5 1.5 0 0 1 8 48.5V4.5A1.5 1.5 0 0 1 9.5 3Z"
          fill="url(#notes-strip-spine)"
        />
        <path d="M8 9H15M8 11H15M8 42H15M8 44H15" stroke="oklch(0.8 0.09 85)" strokeWidth="0.9" />
        <rect x="20" y="10" width="18" height="15" rx="0.6" fill="oklch(0.91 0.03 85)" />
        <path
          d="M23 14.5H35M25 17.5H33M26.5 21.5H31.5"
          stroke="oklch(0.42 0.05 250)"
          strokeWidth="1.3"
        />
        <path d="M19 45H39" stroke="oklch(0.8 0.09 85)" strokeWidth="0.9" />
      </>
    )
  },
  {
    name: "chess",
    drawing: (
      <>
        <defs>
          <linearGradient id="notes-strip-boxwood" gradientUnits="userSpaceOnUse" x1="7" x2="33">
            <stop offset="0" stopColor="oklch(0.7 0.09 75)" />
            <stop offset="0.36" stopColor="oklch(0.92 0.06 85)" />
            <stop offset="0.62" stopColor="oklch(0.77 0.09 77)" />
            <stop offset="1" stopColor="oklch(0.48 0.08 62)" />
          </linearGradient>
          <linearGradient
            id="notes-strip-walnut"
            gradientUnits="userSpaceOnUse"
            x1="34.5"
            x2="51.5"
          >
            <stop offset="0" stopColor="oklch(0.38 0.05 45)" />
            <stop offset="0.36" stopColor="oklch(0.58 0.07 50)" />
            <stop offset="0.62" stopColor="oklch(0.41 0.06 45)" />
            <stop offset="1" stopColor="oklch(0.25 0.035 40)" />
          </linearGradient>
        </defs>
        <g className="strip-queen">
          <path d={QUEEN} fill="url(#notes-strip-boxwood)" />
          <path
            d="M14 20H26M15 22.8H25M10.6 40.5H29.4M9.8 43.5H30.2M7 48.5H33"
            stroke="oklch(0.38 0.07 58)"
            strokeOpacity="0.55"
            strokeWidth="0.8"
          />
          <circle cx="20" cy="4" r="2.1" fill="url(#notes-strip-boxwood)" />
        </g>
        <path d={PAWN} fill="url(#notes-strip-walnut)" />
        <path
          d="M39.4 33.8H46.6M39.6 36.3H46.4M37 44.2H49M36.6 46.4H49.4"
          stroke="oklch(0.15 0.02 40)"
          strokeOpacity="0.55"
          strokeWidth="0.8"
        />
      </>
    )
  },
  {
    name: "first-day",
    drawing: (
      <>
        <defs>
          <linearGradient id="notes-strip-sheet" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="oklch(0.97 0.008 90)" />
            <stop offset="1" stopColor="oklch(0.87 0.015 88)" />
          </linearGradient>
          <linearGradient id="notes-strip-binding" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="oklch(0.47 0.07 160)" />
            <stop offset="1" stopColor="oklch(0.31 0.055 163)" />
          </linearGradient>
        </defs>
        {/* The days already torn off leave a thin block behind this one. */}
        <path
          d="M9 9H48V51.5A1.5 1.5 0 0 1 46.5 53H10.5A1.5 1.5 0 0 1 9 51.5Z"
          fill="oklch(0.6 0.015 85)"
        />
        <path
          d="M9 9H47.3V50.9A1.2 1.2 0 0 1 46.1 52.1H10.2A1.2 1.2 0 0 1 9 50.9Z"
          fill="oklch(0.78 0.015 87)"
        />
        <g className="strip-sheet">
          <path d="M9 9H46.5V42.5Q43 45 38 51H10A1 1 0 0 1 9 50Z" fill="url(#notes-strip-sheet)" />
          {/* The corner that already curls off the block. */}
          <path
            d="M46.5 42.5Q43.5 42.6 39.6 41.6Q40.2 46.5 38 51Q43.6 48 46.5 42.5Z"
            fill="oklch(0.99 0.004 90)"
          />
          <path d="M39.6 41.6Q40.2 46.5 38 51Q39 45.5 38.2 42Z" fill="oklch(0 0 0 / 0.14)" />
          <path
            d="M22.5 25.6L29 20.6V40.5"
            fill="none"
            stroke="oklch(0.5 0.17 26)"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M16 45.5H32" stroke="oklch(0.62 0.012 85)" strokeWidth="1.5" />
        </g>
        <path
          d="M9.5 4H46.5A1.5 1.5 0 0 1 48 5.5V13H8V5.5A1.5 1.5 0 0 1 9.5 4Z"
          fill="url(#notes-strip-binding)"
        />
        <path d="M8 13H48V14H8Z" fill="oklch(0 0 0 / 0.22)" />
        <path
          d="M17 8.5H21M35 8.5H39"
          stroke="oklch(0.85 0.01 260)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </>
    )
  },
  {
    name: "balloon",
    drawing: (
      <g className="strip-balloon">
        <defs>
          <clipPath id="notes-strip-envelope">
            <path d={BALLOON} />
          </clipPath>
          <radialGradient id="notes-strip-volume" cx="0.34" cy="0.26" r="0.8">
            <stop offset="0" stopColor="oklch(1 0 0)" stopOpacity="0.32" />
            <stop offset="0.4" stopColor="oklch(1 0 0)" stopOpacity="0" />
            <stop offset="0.5" stopColor="oklch(0.15 0.03 30)" stopOpacity="0" />
            <stop offset="1" stopColor="oklch(0.15 0.03 30)" stopOpacity="0.6" />
          </radialGradient>
        </defs>
        <path
          d="M23.5 41L25.3 48M32.5 41L30.7 48M28 41V48"
          stroke="oklch(0.62 0.02 70)"
          strokeWidth="0.7"
        />
        <g clipPath="url(#notes-strip-envelope)">
          {SUNRISE.map(({ y, color }) => (
            <path key={y} d={`M0 ${y}Q28 ${y + 5} 56 ${y}V44H0Z`} fill={color} />
          ))}
          <path d={CHIMNEYS} fill="oklch(0.66 0.085 52)" />
          <path d={CHIMNEY_CAPS} fill="oklch(0.42 0.06 42)" />
          <path
            d={BALLOON_SEAMS}
            fill="none"
            stroke="oklch(0.25 0.04 30)"
            strokeOpacity="0.22"
            strokeWidth="0.6"
          />
          <path d="M20 39.5H36V42H20Z" fill="oklch(0.36 0.05 40)" />
          <path d={BALLOON} fill="url(#notes-strip-volume)" />
        </g>
        <path
          d="M24.5 47.5H31.5L30.9 53A1 1 0 0 1 29.9 54H26.1A1 1 0 0 1 25.1 53Z"
          fill="oklch(0.55 0.08 62)"
        />
        <path d="M28.5 47.5H31.5L30.9 53A1 1 0 0 1 29.9 54H28.5Z" fill="oklch(0.42 0.07 58)" />
        <path
          d="M24 47.7H32"
          stroke="oklch(0.33 0.05 50)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    )
  },
  {
    name: "news",
    drawing: (
      <>
        <defs>
          <linearGradient id="notes-strip-paper" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="oklch(0.94 0.012 85)" />
            <stop offset="1" stopColor="oklch(0.8 0.02 80)" />
          </linearGradient>
          <linearGradient id="notes-strip-tea" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="oklch(0.42 0.13 35)" />
            <stop offset="0.35" stopColor="oklch(0.62 0.17 45)" />
            <stop offset="1" stopColor="oklch(0.36 0.11 30)" />
          </linearGradient>
          <linearGradient id="notes-strip-saucer" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="oklch(0.97 0.006 90)" />
            <stop offset="1" stopColor="oklch(0.72 0.015 85)" />
          </linearGradient>
        </defs>
        <g transform="rotate(-6 23 27)">
          {/* The folded pages below the front page. */}
          <path d="M5 6H42V50.5H5Z" fill="oklch(0.58 0.02 78)" />
          <path d="M4.5 5H41.3V49.3H4.5Z" fill="oklch(0.72 0.02 80)" />
          <path d="M4 4H40.5V48H4Z" fill="url(#notes-strip-paper)" />
          <path d="M8 9.5H36.5" stroke="oklch(0.27 0.02 60)" strokeWidth="4" />
          <path d="M8 14H36.5" stroke="oklch(0.27 0.02 60)" strokeWidth="0.7" />
          <path d="M8 18.5H31" stroke="oklch(0.35 0.02 60)" strokeWidth="2.2" />
          <rect x="8" y="22.5" width="13" height="10" fill="oklch(0.52 0.035 235)" />
          <path d="M8 32.5V30L12 26.5L15 29.5L17.5 27.5L21 31V32.5Z" fill="oklch(0.36 0.03 240)" />
          <path
            d="M24 23.5H36.5M24 26.5H36.5M24 29.5H36.5M24 32.5H33M8 36.5H21M8 39.5H21M8 42.5H18M24 36.5H36.5M24 39.5H36.5M24 42.5H36.5"
            stroke="oklch(0.6 0.015 75)"
            strokeWidth="1.1"
          />
        </g>
        <g transform="translate(16.6 18.6) scale(0.8)">
          <path
            d="M14 38H46C45 42.6 39.5 45 30 45S15 42.6 14 38Z"
            fill="oklch(0.2 0.01 60 / 0.35)"
          />
          <g className="strip-spoon">
            <path
              d="M31 30L39.5 -6"
              stroke="oklch(0.83 0.01 250)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
          <path d={TEA_GLASS} fill="oklch(0.9 0.02 80 / 0.3)" />
          <path d={TEA} fill="url(#notes-strip-tea)" fillOpacity="0.94" />
          <path d="M22.9 6.5H37.1" stroke="oklch(0.74 0.15 55)" strokeWidth="1.4" />
          <path d={TEA_GLASS} fill="none" stroke="oklch(0.96 0.01 90 / 0.75)" strokeWidth="1.1" />
          <path
            d="M24 26C23.6 28.5 24 31.5 25.4 33.6"
            fill="none"
            stroke="oklch(1 0 0 / 0.6)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M14 37.4H46C45 42 39.5 44.4 30 44.4S15 42 14 37.4Z"
            fill="url(#notes-strip-saucer)"
          />
          <path
            d="M17.4 41H42.6C40 43.4 36 44.4 30 44.4S20 43.4 17.4 41Z"
            fill="oklch(0.55 0.15 28)"
          />
        </g>
      </>
    )
  }
]
