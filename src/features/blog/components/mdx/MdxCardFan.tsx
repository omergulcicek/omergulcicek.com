import type { CSSProperties } from "react"

type MdxCardFanProps = {
  /** Public paths of portrait cards (2:3), left to right; the middle one is on top. */
  images: readonly string[]
  /** One description for the whole hand, since the cards are read together. */
  alt: string
}

type FanStyle = CSSProperties & Record<`--${string}`, number>

/**
 * `<CardFan>`: cards held like a hand. Hovering opens the hand, and the card under the pointer
 * comes forward. CSS only (`.card-fan`), so the post ships no script for it.
 */
export function MdxCardFan({ images, alt }: MdxCardFanProps) {
  const middle = (images.length - 1) / 2

  return (
    <div role="img" aria-label={alt} className="not-prose card-fan relative my-8 aspect-3/2">
      {images.map((src, index) => {
        const offset = index - middle
        const style: FanStyle = { "--fan-i": offset, "--fan-z": images.length - Math.abs(offset) }
        return (
          <div key={src} className="card-fan-slot" style={style}>
            <img
              src={src}
              alt=""
              width={480}
              height={720}
              className="card-fan-card h-auto w-full"
              // At the top of the post, so it is not left to lazy loading.
              fetchPriority={offset === 0 ? "high" : "auto"}
            />
          </div>
        )
      })}
    </div>
  )
}
