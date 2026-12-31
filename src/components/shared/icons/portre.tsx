import type { ComponentProps } from "react"

import portreLogo from "@/assets/portre-logo.svg"

/** Portre's logo, its happy ghost on a blue ground. */
export function PortreIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 280 280" aria-hidden {...props}>
      <image href={portreLogo} width="280" height="280" />
    </svg>
  )
}
