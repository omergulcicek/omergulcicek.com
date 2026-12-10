import { useId } from "react"
import type { SVGProps } from "react"

/** The Takvim mark, in its own brand colors. `useId` keeps its gradient and clip ids unique. */
export function TakvimLogo(props: SVGProps<SVGSVGElement>) {
  const id = useId()
  const fold = `${id}-fold`
  const clip = `${id}-clip`

  return (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <defs>
        <linearGradient id={fold} x1="22" y1="22" x2="27" y2="27" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C9BB9E" />
          <stop offset="1" stopColor="#EDE4D2" />
        </linearGradient>
        <clipPath id={clip}>
          <path d="M4 12a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v9l-7 7H10a6 6 0 0 1-6-6V12Z" />
        </clipPath>
      </defs>
      <path d="M4 12a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v9l-7 7H10a6 6 0 0 1-6-6V12Z" fill="#F5EFE2" />
      <rect x="0" y="0" width="32" height="14" fill="#E5483B" clipPath={`url(#${clip})`} />
      <path d="M28 21l-7 7" stroke="#2B2420" strokeOpacity="0.18" strokeWidth="1.2" />
      <path d="M28 21h-4a3 3 0 0 0-3 3v4l7-7Z" fill={`url(#${fold})`} />
      <rect x="9" y="17.5" width="11" height="2.6" rx="1.3" fill="#2B2420" />
      <rect x="9" y="22.2" width="6.5" height="2.6" rx="1.3" fill="#2B2420" fillOpacity="0.35" />
      <rect x="9.5" y="2.5" width="3" height="7" rx="1.5" fill="#F5EFE2" />
      <rect x="19.5" y="2.5" width="3" height="7" rx="1.5" fill="#F5EFE2" />
      <rect x="9.5" y="7" width="3" height="2.5" rx="1.25" fill="#B8352B" />
      <rect x="19.5" y="7" width="3" height="2.5" rx="1.25" fill="#B8352B" />
    </svg>
  )
}
