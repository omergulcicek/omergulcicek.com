import { cn } from "cn"

import type { Me } from "@/schemas/me.schema"

import { surfaceDoubleFrameSmClass } from "@/components/shared/surface.styles"

type ExperienceLogoProps = {
  logo: Me["experiences"][number]["logo"]
  size: "md" | "sm"
  alt?: string
  title?: string
  className?: string
}

const SIZES = {
  md: {
    box: "size-10",
    pixels: 40,
    pair: "size-8",
    pairPixels: 32,
    first: "top-0 -left-1.5",
    second: "-right-1.5 bottom-0"
  },
  sm: {
    box: "size-8",
    pixels: 32,
    pair: "size-6",
    pairPixels: 24,
    first: "top-0 -left-1",
    second: "-right-1 bottom-0"
  }
} as const

/**
 * A company logo. Work spread across two projects gets both logos, tilted away from each other
 * and overlapping around the same box (spilling a little past its sides), so the timeline and
 * rows keep their alignment.
 */
export function ExperienceLogo({ logo, size, alt = "", title, className }: ExperienceLogoProps) {
  const sizes = SIZES[size]

  if (typeof logo === "string") {
    return (
      <img
        src={logo}
        alt={alt}
        title={title}
        width={sizes.pixels}
        height={sizes.pixels}
        loading="lazy"
        decoding="async"
        className={cn(
          "relative shrink-0 bg-background object-cover",
          sizes.box,
          surfaceDoubleFrameSmClass,
          className
        )}
      />
    )
  }

  return (
    <span
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      title={title}
      className={cn("relative block shrink-0", sizes.box, className)}
    >
      {logo.map((src, index) => (
        <img
          key={src}
          src={src}
          alt=""
          width={sizes.pairPixels}
          height={sizes.pairPixels}
          loading="lazy"
          decoding="async"
          className={cn(
            "absolute bg-background object-cover",
            sizes.pair,
            surfaceDoubleFrameSmClass,
            index === 0 ? cn(sizes.first, "-rotate-8") : cn(sizes.second, "rotate-8")
          )}
        />
      ))}
    </span>
  )
}
