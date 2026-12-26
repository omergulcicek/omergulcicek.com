import type { ReactNode } from "react"

import { cn } from "cn"

import { POST_LOGOS } from "@/features/blog/constants/post-logos.constants"

type PostIconProps = {
  /** A key of `POST_LOGOS`; an unknown name draws nothing. */
  name: string
  /** `heading` stands before a title, `inline` before a name in a sentence. */
  variant?: "heading" | "inline"
  /** The name the logo belongs to, which then never wraps away from it. */
  children?: ReactNode
}

/** `<Icon name="spotify" />`: a small logo or icon. Decorative, as the text beside it names it. */
export function PostIcon({ name, variant = "heading", children }: PostIconProps) {
  const Logo = POST_LOGOS[name]
  const icon = Logo ? (
    <Logo
      aria-hidden
      className={cn(
        "inline-block",
        variant === "heading"
          ? "mr-2.5 size-[0.9em] align-[-0.08em]"
          : "mr-1 size-[0.9em] align-[-0.1em]"
      )}
    />
  ) : null

  return children === undefined ? (
    icon
  ) : (
    <span className="whitespace-nowrap">
      {icon}
      {children}
    </span>
  )
}
