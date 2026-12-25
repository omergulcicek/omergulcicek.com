import { clamp, easeInOutSine, lerp, segment } from "@/helpers/easing"

import {
  CARD_SIZE,
  COVER_HEIGHT,
  SEARCH_BOX
} from "@/features/projects/constants/gitscout-scene.constants"
import { cardAt, SCENE, SPARK_TIMES } from "@/features/projects/helpers/gitscout-timeline"

/** 27 × 40 pixels cover the card. */
const CARD_COLUMNS = 27
const CARD_ROWS = 40
const PIXEL = CARD_SIZE.width / CARD_COLUMNS
const FLIGHT = 0.62
const SPARK_LIFE = 0.8

type Rgb = readonly [number, number, number]

/** The search bar and its button, and the bronze that the card starts with. */
const BAR: Rgb = [62, 57, 48]
const BUTTON: Rgb = [237, 192, 74]
const BRONZE: Rgb = [230, 180, 138]
const SPARK_COLORS = ["#ffc89a", "#e6ebf1", "#ffd866", "#ffd866"] as const

/** Seeded, so every visit draws the same pixels. */
function createRandom(seed: number) {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return (state - 1) / 2147483646
  }
}

const random = createRandom(7)

const PIXELS = Array.from({ length: CARD_COLUMNS * CARD_ROWS }, (_, index) => {
  const along = random()
  return {
    fromX: (along - 0.5) * SEARCH_BOX.width,
    fromY: COVER_HEIGHT / 2 - SEARCH_BOX.bottom - random() * SEARCH_BOX.height,
    toX: (((index % CARD_COLUMNS) + 0.5) / CARD_COLUMNS - 0.5) * CARD_SIZE.width,
    toY: ((Math.floor(index / CARD_COLUMNS) + 0.5) / CARD_ROWS - 0.5) * CARD_SIZE.height,
    color: along > 0.86 ? BUTTON : BAR,
    delay: random() * (SCENE.card - SCENE.hit - FLIGHT),
    side: (random() - 0.5) * 22,
    rise: 4 + random() * 10
  }
})

const SPARKS = Array.from({ length: 44 }, () => ({
  angle: random() * Math.PI * 2,
  reach: 2.5 + random() * 8,
  size: random() < 0.35 ? 0.9 : 0.55,
  life: 0.45 + random() * 0.55
}))

const mix = (from: Rgb, to: Rgb, progress: number) =>
  `rgb(${from.map((value, index) => Math.round(lerp(value, to[index] ?? value, progress))).join(" ")})`

type View = {
  context: CanvasRenderingContext2D
  width: number
  height: number
}

/** Paints the pixels of the broken search bar on their way to the card, and the ones each big moment throws. */
export function drawPixels({ context, width, height }: View, time: number) {
  context.clearRect(0, 0, width, height)
  const em = height / COVER_HEIGHT
  const card = cardAt(time)
  const square = (x: number, y: number, size: number) =>
    context.fillRect(
      width / 2 + (x - size / 2) * em,
      height / 2 + (y - size / 2) * em,
      size * em,
      size * em
    )

  const fade = 1 - segment(time, SCENE.card + 0.02, SCENE.card + 0.25)
  if (time > SCENE.hit && fade > 0) {
    context.globalAlpha = fade
    for (const { fromX, fromY, toX, toY, color, delay, side, rise } of PIXELS) {
      const flight = segment(time, SCENE.hit + delay, SCENE.hit + delay + FLIGHT)
      const progress = easeInOutSine(flight)
      const arc = Math.sin(Math.PI * progress)
      context.fillStyle = mix(color, BRONZE, segment(progress, 0.2, 0.8))
      square(
        lerp(fromX, card.x + toX * card.scale, progress) + arc * side,
        lerp(fromY, card.y + toY * card.scale, progress) - arc * rise,
        // A little larger than its place, so the full card has no gaps.
        PIXEL * card.scale * 1.06
      )
    }
  }

  SPARK_TIMES.forEach((at, burst) => {
    const age = time - at
    if (age <= 0 || age > SPARK_LIFE) return
    const isClash = at === SCENE.clash
    const box = isClash ? { width: 3, height: 3 } : CARD_SIZE
    const [x, y] = isClash ? [0, -3] : [card.x, card.y]

    context.fillStyle = SPARK_COLORS[burst] ?? SPARK_COLORS[0]
    for (const { angle, reach, size, life } of SPARKS) {
      // They vanish in steps, as pixels do.
      const left = Math.ceil(clamp(1 - age / (life * SPARK_LIFE)) * 4) / 4
      const out = (1 - Math.exp(-age * 5)) * reach
      context.globalAlpha = left
      square(
        x + Math.cos(angle) * (box.width * 0.58 + out),
        y + Math.sin(angle) * (box.height * 0.58 + out) + age * age * 5,
        size
      )
    }
  })
  context.globalAlpha = 1
}
