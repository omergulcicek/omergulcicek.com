import { readFileSync } from "node:fs"

import postImageSizes from "@/features/blog/constants/post-image-sizes.json"
import { readImageSize } from "@/features/blog/helpers/read-image-size"

export type PostImage = {
  src: string
  width: number
  height: number
  /** Set when a smaller copy of the image exists. */
  srcSet?: string
}

/** The width of the smaller copies, which end in `-672`: the post's column. */
const SMALL_WIDTH = 672

const SIZES = new Map(Object.entries(postImageSizes))

/**
 * The images of the unpublished posts, kept out of `public/` and git. A build replaces `DEV` with
 * false, so neither the files nor their names get into it.
 */
const DRAFT_IMAGES = import.meta.env.DEV
  ? import.meta.glob<string>("/content-drafts-media/**/*.webp", {
      query: "?url",
      import: "default",
      eager: true
    })
  : {}

function getDraftImage(src: string): PostImage | null {
  const path = `/content-drafts-media${src}`
  const url = DRAFT_IMAGES[path]
  if (!url) return null

  const size = readImageSize(new Uint8Array(readFileSync(`.${path}`)))
  return size && { src: url, ...size }
}

/** An image a post names by its address, with its size. Null when there is no such file. */
export function getPostImage(src: string): PostImage | null {
  const path = decodeURI(src)
  const [width, height] = SIZES.get(path) ?? []
  if (!width || !height) return import.meta.env.DEV ? getDraftImage(path) : null

  const smallPath = path.replace(/(\.\w+)$/, `-${SMALL_WIDTH}$1`)
  const srcSet = SIZES.has(smallPath)
    ? `${smallPath} ${SMALL_WIDTH}w, ${path} ${width}w`
    : undefined

  return { src: path, width, height, srcSet }
}
