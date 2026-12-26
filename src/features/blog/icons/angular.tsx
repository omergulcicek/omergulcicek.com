import { useId } from "react"
import type { ComponentProps } from "react"

// `useId` keeps the gradient and mask ids unique when several logos share a page.

export function AngularIcon(props: ComponentProps<"svg">) {
  const id = useId()
  return (
    <svg fill="none" viewBox="0 0 242 256" aria-hidden {...props}>
      <g clipPath={`url(#${id}-a)`}>
        <mask
          id={`${id}-b`}
          width="242"
          height="256"
          x="0"
          y="0"
          maskUnits="userSpaceOnUse"
          style={{ maskType: "luminance" }}
        >
          <path fill="#fff" d="M0 0h242v256H0V0Z" />
        </mask>
        <g mask={`url(#${id}-b)`}>
          <path
            fill={`url(#${id}-c)`}
            d="m241 43-9 136L149 0l92 43Zm-58 176-62 36-63-36 12-31h101l12 31ZM121 68l32 80H88l33-80ZM9 179 0 43 92 0 9 179Z"
          />
          <path
            fill={`url(#${id}-d)`}
            d="m241 43-9 136L149 0l92 43Zm-58 176-62 36-63-36 12-31h101l12 31ZM121 68l32 80H88l33-80ZM9 179 0 43 92 0 9 179Z"
          />
        </g>
      </g>
      <defs>
        <linearGradient
          id={`${id}-c`}
          x1="53.2"
          x2="245"
          y1="231.9"
          y2="140.7"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#E40035" />
          <stop offset=".2" stopColor="#F60A48" />
          <stop offset=".4" stopColor="#F20755" />
          <stop offset=".5" stopColor="#DC087D" />
          <stop offset=".7" stopColor="#9717E7" />
          <stop offset="1" stopColor="#6C00F5" />
        </linearGradient>
        <linearGradient
          id={`${id}-d`}
          x1="44.5"
          x2="170"
          y1="30.7"
          y2="174"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FF31D9" />
          <stop offset="1" stopColor="#FF5BE1" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}-a`}>
          <path fill="#fff" d="M0 0h242v256H0z" />
        </clipPath>
      </defs>
    </svg>
  )
}
