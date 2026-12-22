import type { ReactNode } from "react"

type CalendarSticker = {
  day: number
  /** The two ends of the tile's gradient. */
  colors: readonly [string, string]
  /** In degrees, as if put on by hand. */
  tilt: number
  /** Drawn on a 24 × 24 grid. */
  drawing: ReactNode
}

/** Days of March 2027 that the app really has, in the order they land on the page. */
export const CALENDAR_STICKERS: readonly CalendarSticker[] = [
  {
    // The Night of Power.
    day: 5,
    colors: ["#4a4fb5", "#262a6e"],
    tilt: -5,
    drawing: (
      <>
        <path d="M17.6 14.9A7.3 7.3 0 1 1 11 4.8a6 6 0 0 0 6.6 10.1Z" fill="#ffd56b" />
        <path
          d="m17.2 5.2.75 1.85 1.85.75-1.85.75-.75 1.85-.75-1.85-1.85-.75 1.85-.75Z"
          fill="#fff3cf"
        />
      </>
    )
  },
  {
    // The first day of the Ramadan feast, when children go around for candy.
    day: 9,
    colors: ["#ff8fb1", "#ee4f83"],
    tilt: 6,
    drawing: (
      <g transform="rotate(-35 12 12)">
        <path d="M7.5 12 2.8 8.3v7.4ZM16.5 12l4.7-3.7v7.4Z" fill="#ffe3ec" />
        <circle cx="12" cy="12" r="5" fill="#fff" />
        <path
          d="M9.7 7.6c1.9 2.7 1.9 6.1 0 8.8M13.9 7.4c1.9 2.9 1.9 6.3 0 9.2"
          fill="none"
          stroke="#ee4f83"
          strokeWidth="1.5"
        />
      </g>
    )
  },
  {
    // A derby.
    day: 14,
    colors: ["#45c07a", "#1d8a50"],
    tilt: 5,
    drawing: (
      <>
        <circle cx="12" cy="12" r="7.8" fill="#fff" />
        <path
          d="m12 8.7 3.15 2.3-1.2 3.7h-3.9L8.85 11Z"
          fill="#1b2a22"
          stroke="#1b2a22"
          strokeLinejoin="round"
        />
        <path
          d="M12 8.7V4.5M15.15 11l4.1-1.3M13.95 14.7l2.6 3.5M10.05 14.7l-2.6 3.5M8.85 11l-4.1-1.3"
          stroke="#1b2a22"
          strokeWidth="1.3"
        />
      </>
    )
  },
  {
    // The naval victory of Çanakkale.
    day: 18,
    colors: ["#f0392f", "#c8101a"],
    tilt: -4,
    drawing: (
      <path
        d="M14.39 14.90A5.6 5.6 0 1 1 14.39 9.10A4.5 4.5 0 1 0 14.39 14.90ZM13.70 12.00L15.57 11.39L15.57 9.43L16.72 11.02L18.58 10.41L17.43 12.00L18.58 13.59L16.72 12.98L15.57 14.57L15.57 12.61Z"
        fill="#fff"
      />
    )
  },
  {
    // The week of forests begins.
    day: 22,
    colors: ["#c5e8a4", "#86c565"],
    tilt: 5,
    drawing: (
      <>
        <rect x="11" y="16" width="2" height="4.2" rx="0.6" fill="#7b4b2a" />
        <path d="m12 3.6 4.2 5.6H7.8Z" fill="#2f8f4e" />
        <path d="m12 6.8 5.2 6.2H6.8Z" fill="#27804a" />
        <path d="m12 10.4 6.2 6.8H5.8Z" fill="#1f6e3f" />
      </>
    )
  },
  {
    // The birthday of the novelist Yakup Kadri Karaosmanoğlu.
    day: 27,
    colors: ["#ffcb5c", "#f29a1f"],
    tilt: -6,
    drawing: (
      <>
        <path d="M19.6 4.4c-7.3.3-12.3 4.3-12.8 11.3 6.8.3 11.9-3.8 12.8-11.3Z" fill="#fff" />
        <path
          d="M4.8 19.2c1.7-4.7 5.1-8.5 9.9-10.8"
          fill="none"
          stroke="#7a4300"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </>
    )
  }
]
