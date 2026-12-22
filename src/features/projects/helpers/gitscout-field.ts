import { clamp, easeInOutSine, easeOut, keyframes, lerp, linear, segment } from "@/helpers/easing"

import { SCENE, SPARK_TIMES } from "@/features/projects/helpers/gitscout-timeline"

/*
 * GitHub's contribution graph as a field of 3D bars that flies up and builds the card. World units: the
 * cover is 10 units high and the card stands in the middle at z = 0.
 */
const COLUMNS = 54
const ROWS = 20
const CARD_WIDTH = 4.5
const CARD_HEIGHT = 6.75
/** 27 × 40 tiles cover the card with exactly one per contribution. */
const CARD_COLUMNS = 27
const CARD_ROWS = 40
const CAMERA_Z = 15.86
const FLOOR = -4.4
const CELL = 0.46
const TILE = 0.155
/** How long one contribution flies, in seconds. */
const FLIGHT = 1.25
/** This share of the standing bars moves up and down, this high in world units. */
const MOVING_SHARE = 0.3
const LIFT = 0.25
/** Under the finished card the bars move less, so the card stays the subject. */
const RESTING_LIFT = 0.6

type Rgb = readonly [number, number, number]

/** GitHub's contribution colors in its dark theme. */
const GREENS: readonly Rgb[] = [
  [21, 27, 35],
  [3, 58, 22],
  [25, 108, 46],
  [46, 160, 67],
  [86, 211, 100]
]
const GOLD: Rgb = [240, 197, 82]
/** The card is bronze when it is built, so the tiles land in that color. */
const BRONZE: Rgb = [231, 184, 140]
const SPARK_COLORS = ["#ffb070", "#cfdcf2", "#ffd05c"] as const

/** Seeded, so every visit draws the same field. */
function createRandom(seed: number) {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return (state - 1) / 2147483646
  }
}

const random = createRandom(7)

const CELLS = Array.from({ length: COLUMNS * ROWS }, (_, index) => {
  const column = index % COLUMNS
  // The farthest row first, so nearer bars are painted over it.
  const row = ROWS - 1 - Math.floor(index / COLUMNS)
  const waves = Math.sin(column * 0.31 + 1.3) * 0.5 + Math.sin(column * 0.13 + row * 0.22) * 0.5
  const activity = waves + (random() - 0.45) * 1.6 - (row % 7 > 4 ? 0.35 : 0)
  const x = (column - COLUMNS / 2 + 0.5) * 0.6
  const z = 4.5 - row * 0.72
  return {
    x,
    z,
    distance: Math.hypot(x, (z - 0.5) * 1.2),
    level: clamp(Math.floor(activity * 1.6 + 1.7), 0, 4),
    a: random(),
    b: random(),
    c: random()
  }
})

/** Which tile of the card each contribution flies to: shuffled, so the card fills in everywhere at once. */
const TILES = CELLS.map((cell, index) => ({ index, order: cell.a }))
  .sort((first, second) => first.order - second.order)
  .reduce<{ x: number; y: number }[]>((tiles, { index }, slot) => {
    tiles[index] = {
      x: (((slot % CARD_COLUMNS) + 0.5) / CARD_COLUMNS - 0.5) * CARD_WIDTH,
      y: ((Math.floor(slot / CARD_COLUMNS) + 0.5) / CARD_ROWS - 0.5) * CARD_HEIGHT
    }
    return tiles
  }, [])

const SPARKS = Array.from({ length: 64 }, () => ({
  angle: random() * Math.PI * 2,
  speed: 2 + random() * 6,
  size: 0.03 + random() * 0.05,
  life: 0.4 + random() * 0.6
}))

const css = ([red, green, blue]: Rgb, light = 1) =>
  `rgb(${Math.round(Math.min(255, red * light))} ${Math.round(Math.min(255, green * light))} ${Math.round(Math.min(255, blue * light))})`
const mix = (from: Rgb, to: Rgb, progress: number): Rgb => [
  lerp(from[0], to[0], progress),
  lerp(from[1], to[1], progress),
  lerp(from[2], to[2], progress)
]

type View = {
  context: CanvasRenderingContext2D
  width: number
  height: number
}

/**
 * How far a standing bar has risen. Only some bars move, each at its own pace and from its own moment, so no
 * wave forms; every one starts from rest.
 */
function liftAt({ a, b, c }: (typeof CELLS)[number], seconds: number) {
  if (c > MOVING_SHARE) return 0
  const moving = Math.max(0, seconds - a * 1.5)
  const period = 2.4 + b * 1.6
  return (LIFT * (1 - Math.cos((moving / period) * Math.PI * 2))) / 2
}

/**
 * Paints the field at a given second: standing, in flight, or growing back under the finished card.
 *
 * @param waited Seconds since the field was first shown. The standing bars move on this clock, so they keep
 *   moving while the scene waits at 0 or rests at its end, and do not jump when it starts.
 */
export function drawField({ context, width, height }: View, time: number, waited: number) {
  context.setTransform(1, 0, 0, 1, 0, 0)
  context.clearRect(0, 0, width, height)

  // The camera looks down on the field, levels out for the card and rises a little again.
  const rise = keyframes(time, [
    [SCENE.launch, 1],
    [SCENE.card, 0, easeInOutSine],
    [SCENE.regrow, 0.45, linear],
    [SCENE.end, 0.45]
  ])
  const cameraY = 0.8 * rise
  const unit = height / 10
  const project = (x: number, y: number, z: number) => {
    const scale = (unit * CAMERA_Z) / (CAMERA_Z - z)
    return {
      x: width / 2 + x * scale,
      y: height / 2 - (y - cameraY) * scale - 1.15 * rise * unit,
      scale
    }
  }

  const regrowing = time >= SCENE.regrow
  if (regrowing || time <= SCENE.card + 0.45) {
    CELLS.forEach((cell, index) => {
      const launch = SCENE.launch + cell.distance * 0.02 + cell.b * 0.3
      const flight = regrowing ? 0 : segment(time, launch, launch + FLIGHT)
      if (flight > 0) drawFlying(index, flight)
      else drawBar(cell, regrowing)
    })
  }
  context.globalAlpha = 1
  drawSparks()

  function drawBar(cell: (typeof CELLS)[number], again: boolean) {
    const start = SCENE.regrow + cell.distance * 0.03
    const grown = again ? easeOut(segment(time, start, start + 0.45)) : 1
    if (grown === 0) return

    const wave = time - SCENE.launch
    const shock =
      again || wave < 0
        ? 0
        : Math.exp(-(((cell.distance - wave * 14) * 0.4) ** 2)) * segment(wave, 0, 0.4)
    const lift = liftAt(cell, waited) * (again ? RESTING_LIFT * grown : 1)
    const top = FLOOR + 0.1 + cell.level * 0.3 * grown + lift + shock * 0.5
    const half = CELL / 2
    const near = project(cell.x, top, cell.z + half)
    const far = project(cell.x, top, cell.z - half)
    const ground = project(cell.x, FLOOR, cell.z + half)
    if (near.y > height || near.x < -unit || near.x > width + unit) return

    const color = GREENS[cell.level] ?? GOLD
    const light = 1 + shock * 0.8 + lift * 0.5
    context.globalAlpha = grown * lerp(0.25, 1, segment(cell.z, -9.5, 0)) * (again ? 0.7 : 1)

    // The side that faces the middle of the picture.
    const side = cell.x > 0 ? -half : half
    context.fillStyle = css(color, 0.5 * light)
    context.beginPath()
    context.moveTo(near.x + side * near.scale, near.y)
    context.lineTo(far.x + side * far.scale, far.y)
    context.lineTo(far.x + side * far.scale, far.y + (ground.y - near.y))
    context.lineTo(near.x + side * near.scale, ground.y)
    context.fill()

    context.fillStyle = css(color, 0.72 * light)
    context.fillRect(near.x - half * near.scale, near.y, CELL * near.scale, ground.y - near.y)

    context.fillStyle = css(color, 1.12 * light)
    context.beginPath()
    context.moveTo(near.x - half * near.scale, near.y)
    context.lineTo(far.x - half * far.scale, far.y)
    context.lineTo(far.x + half * far.scale, far.y)
    context.lineTo(near.x + half * near.scale, near.y)
    context.fill()
  }

  function drawFlying(index: number, flight: number) {
    const cell = CELLS[index]
    const tile = TILES[index]
    const tail = 1 - segment(time, SCENE.card + 0.02, SCENE.card + 0.4)
    if (!cell || !tile || tail === 0) return

    const eased = easeInOutSine(flight)
    const arc = Math.sin(Math.PI * eased)
    const swing = arc * (1.6 + cell.b * 1.8)
    const angle = (1 - eased) * (2.6 + cell.c * 1.6)
    const phase = angle + cell.a * Math.PI * 2
    const point = project(
      lerp(cell.x, tile.x, eased) + Math.cos(phase) * swing,
      lerp(FLOOR + 0.1 + cell.level * 0.3 + liftAt(cell, waited), tile.y, eased) +
        arc * 1.4 +
        Math.sin(phase) * swing * 0.5,
      lerp(cell.z, 0, eased) + Math.sin(angle) * swing * 0.8
    )
    const size = lerp(CELL, TILE, eased) * point.scale * tail
    const tumble = flight * (1 - flight) * 9
    const landing = segment(eased, 0.6, 1)
    const green = GREENS[cell.level] ?? GOLD
    const gold = mix(green, GOLD, segment(eased, 0.05, 0.5))

    context.globalAlpha = lerp(lerp(0.25, 1, segment(cell.z, -9.5, 0)), 1, eased)
    context.fillStyle = css(mix(gold, BRONZE, landing), 1 + arc * 0.15)
    context.translate(point.x, point.y)
    context.rotate(tumble * cell.a)
    context.scale(1, lerp(1, Math.abs(Math.cos(tumble * cell.b)) * 0.7 + 0.3, arc))
    context.fillRect(-size / 2, -size / 2, size, size)
    context.setTransform(1, 0, 0, 1, 0, 0)
  }

  /** Short streaks from the edge of the card. */
  function drawSparks() {
    SPARK_TIMES.forEach((at, burst) => {
      const age = time - at
      if (age <= 0 || age > 1) return

      context.fillStyle = SPARK_COLORS[burst] ?? SPARK_COLORS[0]
      for (const spark of SPARKS) {
        const life = clamp(1 - age / spark.life)
        const reach = ((1 - Math.exp(-age * 3.2)) / 3.2) * spark.speed
        const point = project(
          Math.cos(spark.angle) * (reach + CARD_WIDTH / 2),
          Math.sin(spark.angle) * (reach + CARD_HEIGHT / 2) - age * age * 1.2,
          0
        )
        context.globalAlpha = life * 0.9
        context.translate(point.x, point.y)
        context.rotate(-spark.angle)
        context.fillRect(0, 0, spark.size * (1 + life * 3) * unit, spark.size * 0.45 * unit)
        context.setTransform(1, 0, 0, 1, 0, 0)
      }
    })
    context.globalAlpha = 1
  }
}
