import { useState } from "react"

import { ImagesIcon } from "lucide-react"
import { cn } from "cn"

import { ABOUT_PHOTOS } from "@/features/profile/constants/about-photos.constants"
import * as m from "@/paraglide/messages.js"

/**
 * One small photo at a time, with its place below. A click on the photo or on the icon slides the
 * next one in; after the last comes the first.
 */
export function AboutPhotos() {
  const [index, setIndex] = useState(0)
  const [previous, setPrevious] = useState<number | null>(null)
  const current = ABOUT_PHOTOS[index]

  function showNext() {
    setPrevious(index)
    setIndex((index + 1) % ABOUT_PHOTOS.length)
  }

  return (
    <figure className="group/photos relative w-40 sm:w-full">
      <div className="rounded-xl border bg-card p-1.5">
        <div className="relative aspect-4/5 overflow-hidden rounded-lg">
          {ABOUT_PHOTOS.map(({ src, alt }, at) => (
            <img
              key={src}
              src={src}
              alt={alt()}
              aria-hidden={at !== index}
              width={480}
              height={600}
              draggable={false}
              fetchPriority={at === 0 ? "high" : "low"}
              className={cn(
                "absolute inset-0 size-full object-cover",
                // Only the two that trade places move; the rest wait on the right, out of sight.
                (at === index || at === previous) &&
                  "transition-transform duration-500 ease-[cubic-bezier(0.2,0,0.2,1)] motion-reduce:transition-none",
                at === previous && "-translate-x-full",
                at !== index && at !== previous && "translate-x-full"
              )}
            />
          ))}
        </div>
      </div>
      <figcaption className="mt-2 flex items-center justify-between gap-2 text-sm text-muted-foreground">
        <span aria-live="polite">{current?.place()}</span>
        <button
          type="button"
          aria-label={m.about_photo_next()}
          onClick={showNext}
          // The button also covers the photo, so a click there works too.
          className="-mr-1 grid size-7 shrink-0 cursor-pointer place-items-center rounded-full transition-colors duration-150 ease-out outline-none group-hover/photos:text-foreground after:absolute after:inset-0 focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <ImagesIcon aria-hidden className="size-4" />
        </button>
      </figcaption>
    </figure>
  )
}
