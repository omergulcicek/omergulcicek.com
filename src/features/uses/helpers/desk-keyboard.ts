import { KEYBOARD_COLUMNS } from "@/features/uses/constants/desk-keyboard.constants"
import type { DeskKey } from "@/features/uses/constants/desk-keyboard.constants"
import { deskPath, deskPoint } from "@/features/uses/helpers/desk-view"

/** Centimeters. The function row stands a little apart from the others. */
const KEY = { size: 1.9, gap: 0.17, row: 1.94, functionRowGap: 0.5 }
export const KEYBOARD = { back: 15, front: 28.2, side: 22.1, height: 1.9 }
const KEY_TOP = 2.4

const LEFT = (-KEYBOARD_COLUMNS * KEY.size) / 2

function keyArea({ row, column, width }: DeskKey) {
  const back = KEYBOARD.back + 0.6 + row * KEY.row + (row > 0 ? KEY.functionRowGap : 0)
  return {
    left: LEFT + column * KEY.size + KEY.gap,
    right: LEFT + (column + width) * KEY.size - KEY.gap,
    back: back + KEY.gap,
    front: back + KEY.row - KEY.gap
  }
}

/** A strip across the desk, from `back` to `front`, at one height. */
export function deskArea(
  { left, right, back, front }: { left: number; right: number; back: number; front: number },
  h: number
) {
  return deskPath([
    { x: left, z: back, h },
    { x: right, z: back, h },
    { x: right, z: front, h },
    { x: left, z: front, h }
  ])
}

export const keyTop = (key: DeskKey) => deskArea(keyArea(key), KEY_TOP)

/** The light that spills out around a key, on the plate below it. */
export function keyLight(key: DeskKey) {
  const { left, right, back, front } = keyArea(key)
  const spill = KEY.gap + 0.05
  return deskArea(
    { left: left - spill, right: right + spill, back: back - spill, front: front + spill },
    KEYBOARD.height
  )
}

export function keyFront(key: DeskKey) {
  const { left, right, front } = keyArea(key)
  return deskPath([
    { x: left, z: front, h: KEY_TOP },
    { x: right, z: front, h: KEY_TOP },
    { x: right, z: front, h: KEYBOARD.height },
    { x: left, z: front, h: KEYBOARD.height }
  ])
}

export function keyCenter(key: DeskKey) {
  const { left, right, back, front } = keyArea(key)
  return deskPoint({ x: (left + right) / 2, z: (back + front) / 2, h: KEY_TOP })
}
