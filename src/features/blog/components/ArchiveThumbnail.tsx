import { useState } from "react"
import type { ReactNode } from "react"

import type { ArchiveSlug } from "@/features/blog/constants/archive-slugs.constants"

/** How far below or above the screen a row's drawing starts to load. */
const LOAD_MARGIN = "1000px 0px"

type ArchiveThumbnailProps = {
  slug: ArchiveSlug
}

/**
 * The drawing of an older post. These rows are far down the page, so their drawings stay out of the
 * HTML and the page's script, and load when a row comes near. The frame around it keeps its size.
 */
export function ArchiveThumbnail({ slug }: ArchiveThumbnailProps) {
  const [drawing, setDrawing] = useState<ReactNode>(null)

  const loadWhenNear = (slot: SVGGElement) => {
    const frame = slot.ownerSVGElement
    if (!frame) return

    const load = async () => {
      try {
        const { ARCHIVE_THUMBNAILS } =
          await import("@/features/blog/constants/archive-thumbnails.constants")
        setDrawing(ARCHIVE_THUMBNAILS[slug])
      } catch (error) {
        // The drawing is decorative: the row works without it.
        reportError(new Error("Could not load the archive drawings", { cause: error }))
      }
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some(({ isIntersecting }) => isIntersecting)) return
        observer.disconnect()
        void load()
      },
      { rootMargin: LOAD_MARGIN }
    )

    observer.observe(frame)
    return () => observer.disconnect()
  }

  if (!drawing) return <g ref={loadWhenNear} />

  return (
    <g className="transition-opacity duration-200 motion-reduce:transition-none starting:opacity-0">
      {drawing}
    </g>
  )
}
