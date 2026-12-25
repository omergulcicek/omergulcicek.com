import { useEffect, useRef } from "react"

import { PORTRE_PEOPLE } from "@/features/projects/constants/portre-people.constants"
import { facePaths } from "@/features/projects/helpers/portre-face"
import { faceAt, PORTRE_SCENE } from "@/features/projects/helpers/portre-timeline"

/** Thirty pictures a second are enough for faces this small. */
const FRAME_MS = 32

type Attributes = Record<string, string | number>

/** Writes only what has changed: most faces are still most of the time. */
function createWriter(element: Element) {
  const written: Attributes = {}
  return (attributes: Attributes) => {
    for (const [name, value] of Object.entries(attributes)) {
      if (written[name] === value) continue
      written[name] = value
      element.setAttribute(name, `${value}`)
    }
  }
}

function createFace(face: Element, room: number) {
  const parts = (name: string, root = face) =>
    [...root.querySelectorAll(`[data-part="${name}"]`)].map(createWriter)
  const [mouths, lips, tongues, teeth, brows] = [
    parts("mouth"),
    parts("lip"),
    parts("tongue"),
    parts("teeth"),
    parts("brows")
  ]
  const eyes = [...face.querySelectorAll('[data-part="eye"]')].map((eye) => ({
    shapes: parts("shape", eye),
    irises: parts("iris", eye),
    lashes: parts("lashes", eye)
  }))

  return (expression: Parameters<typeof facePaths>[0]) => {
    const paths = facePaths(expression, room)
    mouths.forEach((write) => write({ d: paths.mouth }))
    lips.forEach((write) => write({ d: paths.lip, "stroke-opacity": paths.lipOpacity }))
    tongues.forEach((write) => write(paths.tongue))
    teeth.forEach((write) => write({ d: paths.teeth }))
    brows.forEach((write) => write({ d: paths.brows }))
    eyes.forEach(({ shapes, irises, lashes }, index) => {
      const eye = paths.eyes[index] ?? paths.eyes[0]
      shapes.forEach((write) => write({ d: eye.shape, "stroke-width": eye.line }))
      irises.forEach((write) => write({ transform: paths.iris }))
      lashes.forEach((write) => write({ transform: eye.lashes }))
    })
  }
}

/**
 * Keeps the faces of the Portre cover alive while they are on screen, without rendering React.
 *
 * @param playing Turning it on plays the scene once; before and after it everyone looks around on their own.
 */
export function usePortreScene(playing: boolean) {
  const sceneRef = useRef<SVGSVGElement>(null)
  /** Seconds the wall has been on screen. Kept across plays, so nobody jumps. */
  const waitedRef = useRef(0)

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const faces = [...scene.querySelectorAll('[data-part="face"]')].flatMap((element, index) => {
      const person = PORTRE_PEOPLE[index]
      return person ? [{ person, write: createFace(element, person.room) }] : []
    })
    const started = performance.now()
    let drawnAt = started
    let frame = 0

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw)
      const passed = now - drawnAt
      if (passed < FRAME_MS) return
      drawnAt = now
      // A tab that was hidden goes on where it was.
      waitedRef.current += Math.min(passed, 100) / 1000
      const time = playing ? Math.min((now - started) / 1000, PORTRE_SCENE.end) : 0
      faces.forEach(({ person, write }, index) =>
        write(faceAt(index, person, time, waitedRef.current))
      )
    }

    // Off screen there is nobody to look at.
    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry?.isIntersecting) frame = requestAnimationFrame(draw)
    })
    view.observe(scene)

    return () => {
      cancelAnimationFrame(frame)
      view.disconnect()
    }
  }, [playing])

  return sceneRef
}
