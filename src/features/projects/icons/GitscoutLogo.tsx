import { useId } from "react"
import type { SVGProps } from "react"

/** The flat Gitscout mark (gitscout.io/logo-flat.svg). `useId` keeps its gradient id unique. */
export function GitscoutLogo(props: SVGProps<SVGSVGElement>) {
  const frame = `${useId()}-frame`

  return (
    <svg viewBox="0 0 64 64" {...props}>
      <defs>
        <linearGradient id={frame} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6dc8c" />
          <stop offset="1" stopColor="#a8832a" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill={`url(#${frame})`} />
      <rect x="4.5" y="4.5" width="55" height="55" rx="10" fill="#16151a" />
      <circle cx="32" cy="27" r="11" fill="#060607" stroke="#e9c25a" strokeWidth="3.2" />
      <circle cx="22" cy="47" r="3" fill="#f6dc8c" />
      <circle cx="32" cy="47" r="3" fill="#f6dc8c" />
      <circle cx="42" cy="47" r="3" fill="#f6dc8c" />
    </svg>
  )
}
