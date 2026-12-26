import type { ReactNode } from "react"

import { ReactMarkIcon } from "@/features/blog/icons/react-mark"

const SWATCHES = [
  "oklch(0.8 0.14 85)",
  "oklch(0.7 0.17 45)",
  "oklch(0.6 0.2 15)",
  "oklch(0.48 0.17 330)"
]

/**
 * The subjects on the blog's line, each in an 84 by 60 box. Phones show the first four. Every one is
 * drawn twice, finished and as an outline; `sheet` marks the shapes that hide what is behind them
 * in the outline too.
 */
export const BLOG_STRIP_ITEMS: readonly { name: string; drawing: ReactNode }[] = [
  {
    name: "code",
    drawing: (
      <path
        d="M26 16L12 30L26 44M58 16L72 30L58 44M48 11L36 49"
        fill="none"
        stroke="oklch(0.86 0.008 260)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )
  },
  { name: "react", drawing: <ReactMarkIcon x="12" y="3" width="60" height="54" /> },
  {
    name: "palette",
    drawing: SWATCHES.map((color, index) => (
      <rect
        key={color}
        className="sheet"
        x={8 + index * 14}
        y="10"
        width="26"
        height="40"
        rx="6"
        fill={color}
      />
    ))
  },
  {
    name: "component",
    drawing: (
      <>
        <rect x="9" y="8" width="66" height="44" rx="7" fill="oklch(0.93 0.004 260)" />
        <circle cx="21.5" cy="20.5" r="5.5" fill="oklch(0.78 0.012 260)" />
        <path
          d="M32 18H52M32 23.5H44"
          stroke="oklch(0.7 0.01 260)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <rect x="16" y="33" width="28" height="12" rx="4" fill="oklch(0.55 0.19 258)" />
        <rect x="48" y="33" width="20" height="12" rx="6" fill="oklch(0.62 0.15 150)" />
        <circle className="sheet" cx="62" cy="39" r="4.2" fill="oklch(0.99 0 0)" />
      </>
    )
  },
  {
    name: "terminal",
    drawing: (
      <>
        <rect
          x="8.5"
          y="8.5"
          width="67"
          height="43"
          rx="7"
          fill="oklch(0.14 0.004 260)"
          stroke="oklch(1 0 0 / 0.2)"
        />
        <path
          d="M18 20L25 26L18 32"
          fill="none"
          stroke="oklch(0.78 0.17 150)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32 32H46M18 42H54"
          stroke="oklch(0.6 0.01 260)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </>
    )
  },
  {
    name: "ai",
    drawing: (
      <>
        <path
          d="M37 8C39.5 24 44 28.5 60 31C44 33.5 39.5 38 37 54C34.5 38 30 33.5 14 31C30 28.5 34.5 24 37 8Z"
          fill="oklch(0.72 0.14 300)"
        />
        <path
          d="M62 8C63 14 65 16 71 17C65 18 63 20 62 26C61 20 59 18 53 17C59 16 61 14 62 8Z"
          fill="oklch(0.84 0.08 300)"
        />
      </>
    )
  }
]
