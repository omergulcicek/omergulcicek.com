import { useEffect, useRef, useState } from "react"
import type { KeyboardEvent, PointerEvent, SyntheticEvent } from "react"

import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react"
import { cn } from "cn"

import {
  blockWheel,
  getPhotoZoom,
  prefersReducedMotion,
  SCROLL_KEYS,
  ZOOM_CLOSE,
  ZOOM_OPEN
} from "@/helpers/zoom-animation"

import * as m from "@/paraglide/messages.js"

export type ViewedImage = {
  src: string
  alt: string
  width: number
  height: number
  /** The smaller file the page already shows, visible until the full one arrives. */
  preview: string
  /** The button on the page that holds the image. The large one grows out of it and returns to it. */
  origin: HTMLElement
}

/** How far a finger moves before it counts as a swipe, in pixels. */
const SWIPE_DISTANCE = 40

const CONTROL_STYLES =
  "fixed grid size-10 place-items-center rounded-full bg-secondary text-foreground/80 transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"

/** The middle of the screen, where every image stands once the row has moved. */
const getMiddle = (dialog: HTMLElement) => ({
  x: dialog.clientWidth / 2,
  y: dialog.clientHeight / 2
})

function isOnScreen(element: HTMLElement) {
  const { top, bottom, left, right } = element.getBoundingClientRect()
  return top >= 0 && left >= 0 && bottom <= window.innerHeight && right <= window.innerWidth
}

function setVisible(element: HTMLElement, isVisible: boolean) {
  element.style.visibility = isVisible ? "" : "hidden"
}

type ImageViewerProps = {
  images: readonly ViewedImage[]
  /** The image that opens first. */
  startIndex: number
  /** Called once the image is back in its place. */
  onClose: () => void
}

/**
 * Shows images at full size over the page, one at a time. The first one grows out of its place on
 * the page; the arrow keys, the buttons and a swipe move to the others.
 */
export function ImageViewer({ images, startIndex, onClose }: ImageViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const isClosingRef = useRef(false)
  const swipeStartRef = useRef<number | null>(null)
  const [index, setIndex] = useState(startIndex)
  const [isClosing, setIsClosing] = useState(false)
  const viewed = images[index]

  const getLargeImage = (at: number) =>
    dialogRef.current?.querySelectorAll<HTMLElement>("[data-large]")[at]

  useEffect(() => {
    const dialog = dialogRef.current
    const image = dialog?.querySelectorAll<HTMLElement>("[data-large]")[startIndex]
    const start = images[startIndex]
    if (!dialog || !image || !start) return

    dialog.showModal()
    // Not the close button: the arrow keys would draw a ring around it.
    dialog.focus()
    const animations = prefersReducedMotion()
      ? []
      : [
          image.animate(getPhotoZoom(image, start.origin, getMiddle(dialog)), ZOOM_OPEN),
          dialog.animate({ opacity: [0, 1] }, { ...ZOOM_OPEN, pseudoElement: "::backdrop" })
        ]

    const unblockWheel = blockWheel(dialog)

    return () => {
      unblockWheel()
      for (const animation of animations) animation.cancel()
      dialog.close()
    }
  }, [images, startIndex])

  // The image leaves its place on the page while it is large.
  useEffect(() => {
    const origin = viewed?.origin
    if (!origin) return

    if (!isOnScreen(origin)) origin.scrollIntoView({ block: "center", behavior: "instant" })
    setVisible(origin, false)
    return () => {
      setVisible(origin, true)
    }
  }, [viewed])

  /** Past the last image comes the first one, so both buttons always lead somewhere. */
  function move(step: number) {
    if (!isClosingRef.current) setIndex((index + step + images.length) % images.length)
  }

  /** Sends the image back to its place on the page, then closes. */
  async function close(event: SyntheticEvent) {
    event.preventDefault()
    const dialog = dialogRef.current
    const image = getLargeImage(index)
    if (!dialog || !image || !viewed || isClosingRef.current) return
    isClosingRef.current = true
    setIsClosing(true)

    if (!prefersReducedMotion()) {
      dialog.animate({ opacity: [1, 0] }, { ...ZOOM_CLOSE, pseudoElement: "::backdrop" })
      const frames = getPhotoZoom(image, viewed.origin, getMiddle(dialog)).reverse()
      await image.animate(frames, ZOOM_CLOSE).finished
    }
    dialog.close()
    setVisible(viewed.origin, true)
    viewed.origin.focus({ preventScroll: true })
    onClose()
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowLeft") move(-1)
    if (event.key === "ArrowRight") move(1)
    if (SCROLL_KEYS.includes(event.key)) event.preventDefault()
  }

  function handlePointerUp(event: PointerEvent) {
    const start = swipeStartRef.current
    swipeStartRef.current = null
    if (start === null) return

    const distance = event.clientX - start
    if (Math.abs(distance) > SWIPE_DISTANCE) move(distance > 0 ? -1 : 1)
  }

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      aria-label={viewed?.alt || undefined}
      onCancel={(event) => void close(event)}
      onClick={(event) => void close(event)}
      onKeyDown={handleKeyDown}
      onPointerDown={({ pointerType, isPrimary, clientX }) => {
        swipeStartRef.current = pointerType === "touch" && isPrimary ? clientX : null
      }}
      onPointerUp={handlePointerUp}
      className="m-0 size-full max-h-none max-w-none cursor-zoom-out touch-pinch-zoom overflow-hidden bg-transparent outline-none backdrop:bg-background/95"
    >
      <ul
        // Leaves room for the buttons: under the image on a phone, beside it on a wider screen.
        className="flex size-full transition-transform duration-400 ease-[cubic-bezier(0.2,0,0.2,1)] [--max-height:calc(100svh-9rem)] [--max-width:calc(100vw-2.5rem)] motion-reduce:transition-none sm:[--max-height:min(80svh,48rem)] sm:[--max-width:min(60rem,100vw-10rem)]"
        style={{ transform: `translateX(${index * -100}%)` }}
      >
        {images.map(({ src, alt, width, height, preview }, at) => (
          <li
            key={at}
            aria-hidden={at !== index}
            className="grid size-full shrink-0 place-items-center"
          >
            <img
              data-large
              src={src}
              alt={alt}
              width={width}
              height={height}
              draggable={false}
              loading={Math.abs(at - index) <= 1 ? "eager" : "lazy"}
              // Sized before the file arrives, so the move starts from the right place.
              style={{
                width: `min(${width}px, var(--max-width), var(--max-height) * ${width / height})`,
                backgroundImage: preview ? `url("${preview}")` : undefined
              }}
              className="h-auto rounded-xl bg-cover bg-center"
            />
          </li>
        ))}
      </ul>
      <div
        className={cn(
          "transition-opacity duration-300 starting:opacity-0",
          isClosing && "opacity-0"
        )}
      >
        <button
          type="button"
          aria-label={m.post_image_close()}
          className={cn(CONTROL_STYLES, "top-3 right-3")}
        >
          <XIcon aria-hidden className="size-4" />
        </button>
        {images.length > 1 && (
          <>
            <p className="fixed top-3 left-4 flex h-10 items-center text-sm text-muted-foreground tabular-nums">
              {`${index + 1} / ${images.length}`}
            </p>
            <button
              type="button"
              aria-label={m.post_image_previous()}
              onClick={(event) => {
                event.stopPropagation()
                move(-1)
              }}
              className={cn(
                CONTROL_STYLES,
                "bottom-4 left-4 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2"
              )}
            >
              <ChevronLeftIcon aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              aria-label={m.post_image_next()}
              onClick={(event) => {
                event.stopPropagation()
                move(1)
              }}
              className={cn(
                CONTROL_STYLES,
                "right-4 bottom-4 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2"
              )}
            >
              <ChevronRightIcon aria-hidden className="size-5" />
            </button>
            <p aria-live="polite" className="sr-only">
              {index === startIndex ? "" : viewed?.alt}
            </p>
          </>
        )}
      </div>
    </dialog>
  )
}
