import type { ReactNode } from "react"

import { ArastaAwning } from "@/features/projects/components/ArastaAwning"
import { shade } from "@/features/projects/helpers/arasta-paint"

const BAKERY = { wall: shade("#eeb78a"), accent: shade("#a8472a") }
const LIBRARY = { wall: shade("#b3c9ea"), accent: shade("#2f4f9c") }

/** The two shops that were already on the street, half outside the picture. */
export function ArastaNeighbors() {
  return (
    <>
      <g transform="translate(-70 322)">
        <path d="M0 0V-224H184V0Z" fill={BAKERY.wall} />
        <path d="M-6-224L12-254H172L190-224Z" fill={BAKERY.accent} />
        <path
          d="M6-244H178M0-234H184M92-254V-244M122-254V-244M152-254V-244M77-244V-234M107-244V-234M137-244V-234M167-244V-234M92-234V-224M122-234V-224M152-234V-224"
          strokeOpacity="0.35"
        />
        <Cat />
        <g transform="translate(0 -224)">
          <path className="arasta-glass" style={{ "--level": 2 }} d="M112 14H156V56H112Z" />
          <path d="M134 14V56M112 32H156" />
          <path d="M108 56H160V61H108Z" fill={BAKERY.accent} />
        </g>
        <Front accent={BAKERY.accent} awning="#a8472a">
          <path d="M48 20H101M48 37H101" strokeWidth="3" />
          <path
            d="M50 19Q49 7 59 7Q69 7 68 19ZM72 19Q71 9 77.500 9Q84 9 83 19ZM86 19Q85 9 91.500 9Q98 9 97 19Z"
            fill="#c98a43"
          />
          <path
            d="M50 36Q48 28 54 24Q58 28 57 36ZM62 36Q60 28 66 24Q70 28 69 36ZM82 36Q79 28 85 24Q89 28 88 36ZM91 36Q88 28 94 24Q98 28 97 36Z"
            fill="#e9b565"
          />
          <path d="M0 54H104V64H0Z" fill="#a9744a" />
          <path d="M68 54Q67 46 75 46Q83 46 82 54Z" fill="#f0c27a" />
        </Front>
      </g>
      <g transform="translate(366 322)">
        <path d="M0 0V-296H184V0Z" fill={LIBRARY.wall} />
        <path
          d="M-4-296V-314H22V-304H50V-314H78V-304H106V-314H134V-304H162V-296Z"
          fill={LIBRARY.accent}
        />
        {[-296, -224].map((y, index) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path
              className="arasta-glass"
              style={{ "--level": 3 + index, "--lamp": index ? undefined : "#39415f" }}
              d="M30 60V32C30 5 70 5 70 32V60Z"
            />
            <path d="M50 12V60M30 34H70" />
            <path d="M26 60H74V65H26Z" fill={LIBRARY.accent} />
          </g>
        ))}
        <Front accent={LIBRARY.accent} awning="#2f4f9c">
          <path d="M34 39H42V62H34Z" fill="#c8543b" />
          <path d="M42 43.500H48.500V62H42Z" fill="#5b8fb0" />
          <path d="M48.500 35H56.500V62H48.500Z" fill="#f2b632" />
          <path d="M63.500 62L69.500 60L64.500 40L58 42Z" fill="#6d9a72" />
          <path d="M12 18V9H17V18ZM17 18V6H22V18ZM22 18V7H26V18Z" fill="#7d8fb8" />
          <path d="M8 19H38" strokeWidth="2.5" />
        </Front>
      </g>
    </>
  )
}

type FrontProps = { accent: string; awning: string; children: ReactNode }

/** The ground floor of a neighbor; `children` is what stands in its window. */
function Front({ accent, awning, children }: FrontProps) {
  return (
    <g transform="translate(0 -152)">
      <g transform="translate(12 68)">
        <rect width="104" height="64" fill="#f6e3c5" />
        {children}
        <rect className="arasta-closed" width="104" height="64" />
        <rect x="-4" y="62" width="112" height="6" fill={accent} />
      </g>
      <path d="M122 68H166V152H122Z" fill={accent} />
      <path d="M128 144V114H160V144ZM128 106V76H160V106Z" fill="none" strokeOpacity="0.45" />
      <circle cx="160" cy="110" r="2" fill="#f2b632" />
      <path d="M0 0H184V44H0Z" fill={accent} strokeWidth="2.5" />
      <g transform="translate(0 44)">
        <ArastaAwning color={awning} />
      </g>
    </g>
  )
}

function Cat() {
  const coat = shade("#e39a45")

  return (
    <g transform="translate(128 -254)">
      <path d="M12-3Q26-5 23-19" fill="none" strokeWidth="8" />
      <path d="M11-3Q26-5 23-19" fill="none" stroke={coat} strokeWidth="4" />
      <path d="M-12 0Q-14-22 0-22Q14-22 12 0Z" fill={coat} />
      <path d="M-5 0V-5M5 0V-5" />
      <path d="M-14-40L-6-34H6L14-40V-25Q14-15 0-15Q-14-15-14-25Z" fill={coat} />
      <path d="M-9-27Q-6-24.500-3-27M3-27Q6-24.500 9-27" fill="none" strokeWidth="1.5" />
      <path d="M-2-23H2L0-20.500Z" fill="#d98880" strokeWidth="1" />
    </g>
  )
}
