import type { GetPostImage } from "@/features/blog/components/mdx/post-image.types"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

/** Phones show an image across the screen, wider ones in the post's column. */
const COLUMN_SIZES = "(min-width: 48rem) 42rem, calc(100vw - 2rem)"

/** A narrower image has nothing more to show when it opens. */
const MIN_ZOOM_WIDTH = 480

type PostImageProps = {
  src: string
  alt: string
  getImage: GetPostImage
  locale: Locale
  sizes?: string
  className?: string
}

/**
 * An image that opens larger on click. The button holds the address and size of the full file for
 * PostImageViewer, which runs in the browser.
 */
function ZoomableImage({
  src,
  alt,
  getImage,
  locale,
  sizes = COLUMN_SIZES,
  className
}: PostImageProps) {
  const image = getImage(src)
  if (!image) return <img src={src} alt={alt} loading="lazy" className={className} />

  const picture = (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.srcSet && sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className ?? "h-auto max-h-[80svh] w-auto max-w-full rounded-xl"}
    />
  )
  if (image.width < MIN_ZOOM_WIDTH) return picture

  return (
    <button
      type="button"
      data-zoom={image.src}
      data-width={image.width}
      data-height={image.height}
      aria-haspopup="dialog"
      aria-label={[m.post_image_enlarge({}, { locale }), alt].filter(Boolean).join(": ")}
      className="relative block w-fit max-w-full cursor-zoom-in overflow-hidden rounded-xl outline-none after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-foreground/10 after:ring-inset focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      {picture}
    </button>
  )
}

type PostFigureProps = Pick<PostImageProps, "src" | "getImage" | "locale"> & {
  alt?: string
  /** The width the post asks for, in pixels. */
  width?: string | number
}

/** An image on its own line, with its alternative text as the caption. */
export function PostFigure({ src, alt = "", width, getImage, locale }: PostFigureProps) {
  return (
    <figure className="not-prose" style={width ? { maxWidth: Number(width) } : undefined}>
      <ZoomableImage src={src} alt={alt} getImage={getImage} locale={locale} />
      {alt ? (
        // The image already says the same to a screen reader.
        <figcaption aria-hidden className="mt-2.5 text-sm text-balance text-muted-foreground">
          {alt}
        </figcaption>
      ) : null}
    </figure>
  )
}

type ImageStripProps = Pick<PostImageProps, "getImage" | "locale"> & {
  images: readonly { src: string; alt: string }[]
}

/** The height of the images in a strip, in pixels: `h-80`. */
const STRIP_HEIGHT = 320

/** `<ImagesCarousel>`: images side by side in a row that scrolls and stops at each one. */
export function ImageStrip({ images, getImage, locale }: ImageStripProps) {
  return (
    <ul
      tabIndex={0}
      aria-label={m.post_images_label({ count: images.length }, { locale })}
      className="not-prose flex scroll-fade-x snap-x [scrollbar-width:thin] gap-3 overflow-x-auto rounded-xl pb-3 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      {images.map(({ src, alt }) => {
        const image = getImage(src)
        const width = image ? Math.round((STRIP_HEIGHT * image.width) / image.height) : 0

        return (
          <li key={src} className="shrink-0 snap-start">
            <ZoomableImage
              src={src}
              alt={alt}
              getImage={getImage}
              locale={locale}
              sizes={`${width}px`}
              className="h-80 w-auto max-w-none"
            />
          </li>
        )
      })}
    </ul>
  )
}
