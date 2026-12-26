import { useEffect, useState } from "react"
import type { RefObject } from "react"

import { ImageViewer } from "@/features/blog/components/post/ImageViewer"
import type { ViewedImage } from "@/features/blog/components/post/ImageViewer"

type PostImageViewerProps = {
  contentRef: RefObject<HTMLElement | null>
  /** The HTML of the post; another post brings other images. */
  html: string
}

/** What the button of an image in the text says about its full file. */
function readImage(button: HTMLElement): ViewedImage {
  const image = button.querySelector("img")

  return {
    src: button.dataset.zoom ?? "",
    alt: image?.alt ?? "",
    width: Number(button.dataset.width),
    height: Number(button.dataset.height),
    preview: image?.currentSrc ?? "",
    origin: button
  }
}

/** Opens the images of a post at full size. They are static HTML, so it listens on the content. */
export function PostImageViewer({ contentRef, html }: PostImageViewerProps) {
  const [viewed, setViewed] = useState<{ images: ViewedImage[]; startIndex: number } | null>(null)

  useEffect(() => {
    const content = contentRef.current
    if (!content) return

    const onClick = ({ target }: MouseEvent) => {
      const clicked = target instanceof Element ? target.closest<HTMLElement>("[data-zoom]") : null
      if (!clicked) return

      // Images in a closed section have no place to return to.
      const buttons = [...content.querySelectorAll<HTMLElement>("[data-zoom]")].filter(
        (button) => button === clicked || button.offsetParent !== null
      )
      setViewed({ images: buttons.map(readImage), startIndex: buttons.indexOf(clicked) })
    }
    content.addEventListener("click", onClick)
    return () => content.removeEventListener("click", onClick)
  }, [contentRef, html])

  return viewed && <ImageViewer {...viewed} onClose={() => setViewed(null)} />
}
