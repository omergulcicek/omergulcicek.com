import { TILE_WIDTH } from "@/features/projects/helpers/pokemon-timeline"
import type { PokemonFrame, Pose } from "@/features/projects/helpers/pokemon-timeline"

/** The board is seen from above at an angle, so its tiles are half as deep as they are wide. */
const TILE_RADIUS = TILE_WIDTH / Math.sqrt(3)
const HALF_WIDTH = TILE_WIDTH / 2
const HALF_DEPTH = TILE_RADIUS / 2
const CORNER = HALF_DEPTH / 2

/** From one row of tiles to the next. */
export const ROW_DEPTH = HALF_DEPTH * 1.5
/** The middle of the row the figures stand on, from the top of the cover. */
export const GROUND = 28.5

export const TILE_POINTS = [
  [0, -HALF_DEPTH],
  [HALF_WIDTH, -CORNER],
  [HALF_WIDTH, CORNER],
  [0, HALF_DEPTH],
  [-HALF_WIDTH, CORNER],
  [-HALF_WIDTH, -CORNER]
].join(" ")

/** The line between the two lands. Only its two corners at the middle tile move. */
export const borderPath = ({ won }: Pick<PokemonFrame, "won">) => {
  const x = HALF_WIDTH * (1 - 2 * won)
  const nextRow = ROW_DEPTH + CORNER
  const lastRow = 2 * ROW_DEPTH - CORNER
  return `M${HALF_WIDTH} ${-lastRow - HALF_DEPTH}V${-lastRow}L0 ${-nextRow}V${-HALF_DEPTH}L${x} ${-CORNER}V${CORNER}L0 ${HALF_DEPTH}V${nextRow}L${HALF_WIDTH} ${lastRow}`
}

/** The part of the middle tile on Bulbasaur's side of the line. */
export const wonPath = ({ won }: Pick<PokemonFrame, "won">) => {
  const x = HALF_WIDTH * (1 - 2 * Math.min(won, 1))
  return `M0 ${-HALF_DEPTH}L${x} ${-CORNER}V${CORNER}L0 ${HALF_DEPTH}L${HALF_WIDTH} ${CORNER}V${-CORNER}Z`
}

export const poseTransform = ({ x, height, rotate, scaleX, scaleY }: Pose) =>
  `translate(${x}em, ${-height}em) rotate(${rotate}deg) scale(${scaleX}, ${scaleY})`

/** A figure's shadow stays on the ground, and gets smaller and fainter the higher the figure is. */
export const shadowStyle = ({ x, height, scaleX }: Pose) => {
  const near = 1 - Math.min(height / 24, 0.65)
  return { transform: `translateX(${x}em) scale(${near * scaleX}, ${near})`, opacity: near * 0.5 }
}

export const lidTransform = ({ open }: PokemonFrame["ball"]) => `rotate(${open * 52} 30 0)`

export const burstTransform = ({ burst }: Pick<PokemonFrame, "burst">) => `scale(${burst})`

/** Puts one frame into the elements marked with `data-part`. */
export function drawPokemonFrame(scene: HTMLElement, frame: PokemonFrame) {
  const part = (name: string) =>
    scene.querySelector<HTMLElement | SVGElement>(`[data-part="${name}"]`)

  for (const name of ["ball", "bulbasaur", "squirtle"] as const) {
    const figure = part(name)
    const shadow = part(`${name}-shadow`)
    if (figure) figure.style.transform = poseTransform(frame[name])
    if (shadow) Object.assign(shadow.style, shadowStyle(frame[name]))
  }
  frame.leaves.forEach((leaf, index) => {
    const element = part(`leaf-${index}`)
    if (element) element.style.transform = poseTransform(leaf)
  })
  const stage = part("stage")
  if (stage) stage.style.opacity = String(frame.visible)
  const burst = part("burst")
  if (burst) burst.style.transform = burstTransform(frame)
  const world = part("world")
  if (world) world.style.transform = `translateX(${frame.shake}em)`
  part("lid")?.setAttribute("transform", lidTransform(frame.ball))
  part("won")?.setAttribute("d", wonPath(frame))
  part("border")?.setAttribute("d", borderPath(frame))
}
