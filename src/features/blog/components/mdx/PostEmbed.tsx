import type { ComponentProps } from "react"

import { ArrowUpRightIcon } from "lucide-react"
import { cn } from "cn"

import { mdxLinkClass, panelClass } from "@/features/blog/components/mdx/mdx.styles"

type Embed = {
  src: string
  /** Where the embedded page lives on its own site. */
  href: string
  site: string
  isVideo: boolean
}

/** The posts embed CodePen demos and YouTube videos; anything else is framed as it is. */
function getEmbed(src: string): Embed {
  const url = new URL(src)

  if (url.hostname.endsWith("codepen.io")) {
    url.searchParams.set("theme-id", "dark")
    const href = `${url.origin}${url.pathname.replace("/embed/", "/pen/")}`
    return { src: url.href, href, site: "CodePen", isVideo: false }
  }
  if (url.hostname.endsWith("youtube.com")) {
    const id = url.pathname.split("/").at(-1)
    return {
      // This host sets no cookies until the video plays.
      src: `https://www.youtube-nocookie.com/embed/${id}`,
      href: `https://www.youtube.com/watch?v=${id}`,
      site: "YouTube",
      isVideo: true
    }
  }
  return { src, href: src, site: url.hostname, isVideo: false }
}

/** `<iframe>`: another site's page in the post, with a link to open it there. */
export function PostEmbed({ src = "", title, height }: ComponentProps<"iframe">) {
  const embed = getEmbed(src)

  return (
    <figure className="not-prose">
      <div className={panelClass}>
        <iframe
          src={embed.src}
          title={title}
          loading="lazy"
          allow="fullscreen; picture-in-picture; clipboard-write"
          height={embed.isVideo ? undefined : height}
          className={cn("block w-full", embed.isVideo && "aspect-video")}
        />
      </div>
      <figcaption className="mt-2.5 flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm text-muted-foreground">
        <span className="text-balance">{title?.replace(/\s*-\s*CodePen$/, "")}</span>
        <a href={embed.href} className={cn(mdxLinkClass, "inline-flex items-center gap-1")}>
          {embed.site}
          <ArrowUpRightIcon aria-hidden className="size-3.5 text-muted-foreground" />
        </a>
      </figcaption>
    </figure>
  )
}

/**
 * `<video>`: a muted screen recording. `data-autoplay` lets the page play it while it is in view
 * and motion is welcome, instead of the attribute that would start it at once for everyone.
 */
export function PostVideo({ src, poster, width, height, title }: ComponentProps<"video">) {
  return (
    <figure className="not-prose">
      <div className={panelClass}>
        <video
          src={src}
          poster={poster}
          width={width}
          height={height}
          aria-label={title}
          preload={poster ? "none" : "metadata"}
          data-autoplay=""
          muted
          loop
          playsInline
          controls
          className="block h-auto w-full"
        />
      </div>
    </figure>
  )
}
