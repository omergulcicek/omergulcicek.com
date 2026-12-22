import type { ComponentProps } from "react"

export function HtmxIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path
        fill="currentColor"
        d="M0 13.01v-2l7.09-2.98.58 1.94-5.1 2.05 5.16 2.05-.63 1.9Zm16.37 1.03 5.18-2-5.16-2.09.65-1.88L24 10.95v2.12L17 16z"
      />
      <path fill="#3D72D7" d="M13.52 4.06H16l-5.47 15.88H8.05Z" />
    </svg>
  )
}
