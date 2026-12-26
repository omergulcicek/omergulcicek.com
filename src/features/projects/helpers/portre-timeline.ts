import { clamp, easeInOutSine, keyframes, lerp, segment } from "@/helpers/easing"

import {
  CALM,
  HAPPY,
  REST_MOUTHS,
  SMILE,
  WINK
} from "@/features/projects/constants/portre-faces.constants"
import { PORTRE_PEOPLE } from "@/features/projects/constants/portre-people.constants"
import { mixFaces } from "@/features/projects/helpers/portre-face"
import type { PortreFace, PortrePerson } from "@/features/projects/types/portre.types"

/** The moments of the scene, in seconds: the big one looks around, winks, and its smile goes over the wall. */
export const PORTRE_SCENE = { wink: 1.8, smile: 2.4, laugh: 2.9, calm: 4, end: 4.8 } as const

const STAR = PORTRE_PEOPLE.length - 1
/** The farthest corner of the wall from its middle. */
const FARTHEST = 280
/** How far the pupils go to the side, and up or down. */
const REACH = { x: 8, y: 6 }
const BLINK = 0.24

/** The same number between 0 and 1 for the same person and moment, on every visit. */
function pick(person: number, moment: number) {
  const value = Math.sin(person * 127.1 + moment * 311.7 + 74.7) * 43758.5453
  return value - Math.floor(value)
}

const ease = (time: number, from: number, to: number) => easeInOutSine(segment(time, from, to))
/** Rises at `from`, stays, and is back at 0 at `to`. */
const hold = (time: number, from: number, to: number, ramp = 0.25) =>
  ease(time, from, from + ramp) * (1 - ease(time, to - ramp, to))

/** Where somebody looks when nothing happens: ahead for a while, then somewhere else. */
function glanceAt(person: number, waited: number) {
  const pause = 1.3 + pick(person, 1) * 1.5
  const turn = Math.floor(waited / pause)
  const target = (at: number) => {
    // Everyone starts by looking ahead, as in the still picture.
    if (at <= 0 || pick(person, at + 10) < 0.4) return { x: 0, y: 0 }
    const side = pick(person, at + 200) < 0.5 ? -1 : 1
    return { x: side * REACH.x, y: (pick(person, at + 400) - 0.5) * REACH.y }
  }
  const [from, to] = [target(turn - 1), target(turn)]
  const progress = ease(waited - turn * pause, 0, 0.2)
  return { x: lerp(from.x, to.x, progress), y: lerp(from.y, to.y, progress) }
}

/** Closed and open again, every few seconds. */
function blinkAt(person: number, waited: number) {
  const pause = 2.4 + pick(person, 2) * 2.6
  const at = (waited + pick(person, 3) * (pause - BLINK)) % pause
  return Math.sin(Math.PI * segment(at, pause - BLINK, pause))
}

/** Now and then somebody smiles without a reason. */
function whimAt(person: number, waited: number) {
  const pause = 2.6 + pick(person, 4) * 1.6
  const turn = Math.floor(waited / pause)
  if (turn === 0 || pick(person, turn + 600) < 0.72) return 0
  return hold(waited - turn * pause, 0.2, 2.2, 0.3)
}

function starAt(face: PortreFace, time: number) {
  const { wink, smile, laugh, calm } = PORTRE_SCENE
  const lookX = keyframes(time, [
    [0.15, 0],
    [0.4, -REACH.x, easeInOutSine],
    [0.85, -REACH.x],
    [1.15, REACH.x, easeInOutSine],
    [1.5, REACH.x],
    [1.75, 0, easeInOutSine]
  ])
  const winked = mixFaces({ ...face, lookX, lookY: 0 }, WINK, hold(time, wink, smile, 0.18))
  const smiled = mixFaces(winked, { ...SMILE, lookX }, hold(time, smile - 0.15, calm + 0.3))
  return mixFaces(smiled, HAPPY, hold(time, laugh, calm))
}

/**
 * The face of one person on the wall.
 *
 * @param time Seconds into the scene; at 0 and after its end everyone does what they like.
 * @param waited Seconds since the wall was first shown. It never starts over, so nobody jumps.
 */
export function faceAt(
  index: number,
  person: PortrePerson,
  time: number,
  waited: number
): PortreFace {
  const rest = { ...CALM, ...REST_MOUTHS[person.mouth] }
  const playing = time > 0 && time < PORTRE_SCENE.end
  const glance = glanceAt(index, waited)
  let face: PortreFace = { ...rest, lookX: glance.x, lookY: glance.y }

  if (playing && index === STAR) {
    face = starAt({ ...rest, lookX: 0 }, time)
    // Its own eyes come back to what they were doing before the scene.
    const own = 1 - hold(time, 0, PORTRE_SCENE.end, 0.15)
    face = { ...face, lookX: lerp(face.lookX, glance.x, own), lookY: glance.y * own }
  } else {
    const [toX, toY] = [-(person.x + person.size / 2), -(person.y + person.size / 2)]
    const distance = Math.hypot(toX, toY)
    const delay = index === STAR ? 0 : distance / FARTHEST
    const { wink, smile, calm, end } = PORTRE_SCENE
    const attention = playing ? hold(time, wink + delay * 0.25, end - 0.1) : 0
    const caught = playing ? hold(time, smile + delay * 0.6, calm + delay * 0.6, 0.3) : 0

    face = mixFaces(
      face,
      { lookX: (toX / (distance || 1)) * REACH.x, lookY: (toY / (distance || 1)) * REACH.y },
      attention
    )
    face = mixFaces(
      face,
      { ...SMILE, lookX: face.lookX, lookY: face.lookY },
      Math.max(caught, whimAt(index, waited))
    )
    // About half of them laugh out loud.
    if (pick(index, 5) < 0.5)
      face = mixFaces(
        face,
        { ...HAPPY, lookX: face.lookX, lookY: face.lookY },
        clamp(caught * 2 - 1)
      )
  }

  // Nobody blinks with an eye that is already closed.
  const open = clamp((face.eyeLower - face.eyeUpper) / 54) * (1 - face.wink)
  return mixFaces(face, { eyeCorner: 2, eyeUpper: 10, eyeLower: 10 }, blinkAt(index, waited) * open)
}
