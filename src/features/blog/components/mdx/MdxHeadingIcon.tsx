import type { ReactNode } from "react"

import { cn } from "cn"

import { HEADING_ICONS } from "@/features/blog/constants/heading-icons.constants"

// Raster logos carry their own padding, so they sit a little larger to match the SVG marks.
const SIZE = {
  heading: { svg: "size-[1.05em] align-[-0.15em]", image: "size-[1.3em] align-[-0.3em]" },
  toc: { svg: "size-4", image: "size-5" },
  inline: {
    svg: "mr-1.5 ml-0.5 size-[1em] align-[-0.125em]",
    image: "mr-1.5 ml-0.5 size-[1.2em] align-[-0.25em]"
  }
} as const

type MdxHeadingIconProps = {
  name: string
  /** Inline before a heading, beside a table-of-contents link, or inside a sentence. */
  variant?: keyof typeof SIZE
  className?: string
  /** The name the logo belongs to; kept on one line with the logo so the two never wrap apart. */
  children?: ReactNode
}

function isIconName(name: string): name is keyof typeof HEADING_ICONS {
  return Object.hasOwn(HEADING_ICONS, name)
}

/**
 * `<Icon name="spotify" />`: a logo or icon before a heading, in place of an emoji; `variant="inline"`
 * sits a brand logo beside its name in a sentence. Decorative,
 * so the heading's text stays its accessible name and its table-of-contents label. An unknown
 * name renders nothing rather than breaking the whole post. With children
 * (`<Icon name="astro" variant="inline">**Astro**</Icon>`), the logo and the name stay together.
 */
export function MdxHeadingIcon({ children, ...props }: MdxHeadingIconProps) {
  if (children === undefined) return <IconMark {...props} />

  return (
    <span className="whitespace-nowrap">
      <IconMark {...props} />
      {children}
    </span>
  )
}

function IconMark({ name, variant = "heading", className }: Omit<MdxHeadingIconProps, "children">) {
  if (!isIconName(name)) return null

  const icon = HEADING_ICONS[name]
  const base = cn("inline-block shrink-0", variant === "heading" && "mr-2", className)

  if (icon.kind === "image") {
    // `not-prose` keeps the article's image margins and centering off this inline logo.
    return (
      <span aria-hidden="true" className={cn(base, "not-prose", SIZE[variant].image)}>
        <img
          src={icon.src}
          alt=""
          width={112}
          height={112}
          className="block size-full rounded-[0.2em]"
        />
      </span>
    )
  }

  if (icon.kind === "themed") {
    const { Light, Dark } = icon
    return (
      <>
        <Light
          aria-hidden="true"
          focusable="false"
          className={cn(base, SIZE[variant].svg, "dark:hidden")}
        />
        <Dark
          aria-hidden="true"
          focusable="false"
          className={cn(base, SIZE[variant].svg, "hidden dark:inline-block")}
        />
      </>
    )
  }

  const { Icon } = icon
  return <Icon aria-hidden="true" focusable="false" className={cn(base, SIZE[variant].svg)} />
}
