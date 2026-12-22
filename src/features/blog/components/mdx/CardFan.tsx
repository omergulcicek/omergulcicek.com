import type { CSSProperties } from "react"

import type { GetPostImage } from "@/features/blog/components/mdx/post-image.types"

type CardFanProps = {
  /** Portrait cards from left to right; the middle one lies on top. */
  images: readonly string[]
  /** One text for the whole hand. */
  alt: string
  getImage: GetPostImage
}

/** `<CardFan>`: cards held like a hand. The one under the pointer rises out of it. */
export function CardFan({ images, alt, getImage }: CardFanProps) {
  const middle = (images.length - 1) / 2

  return (
    <div role="img" aria-label={alt} className="card-fan not-prose">
      {images.map((src, index) => {
        const offset = index - middle
        const image = getImage(src)
        const style: CSSProperties & Record<`--${string}`, number> = {
          "--offset": offset,
          zIndex: images.length - Math.abs(offset)
        }

        return (
          <span key={src} className="card-fan-slot" style={style}>
            <img src={image?.src ?? src} alt="" width={image?.width} height={image?.height} />
          </span>
        )
      })}
    </div>
  )
}
