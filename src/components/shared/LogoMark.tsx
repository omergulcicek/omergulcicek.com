import type { ComponentProps } from "react"

import { cn } from "cn"

import { LogoShape } from "@/components/shared/LogoShape"

type LogoMarkProps = Omit<ComponentProps<"svg">, "viewBox" | "children"> & {
  /** Dims every other part, to talk about this one. */
  part?: "dot" | "code" | "rose" | "frame"
}

/** The logo on its blue tile. Decorative: the link or the text around it names it. */
export function LogoMark({ part, className, ...props }: LogoMarkProps) {
  return (
    <svg
      aria-hidden
      viewBox="-104 -104 208 208"
      data-part={part}
      className={cn("logo-mark", className)}
      {...props}
    >
      <rect className="logo-ground" x="-104" y="-104" width="208" height="208" rx="46" />
      <LogoShape />
    </svg>
  )
}
