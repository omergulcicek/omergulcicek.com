/** A key in key units: the column its left side is at and how many columns it takes. */
export type DeskKey = { row: number; column: number; width: number }

/** Key widths of the main block, row by row; a negative one is a gap. */
const MAIN_ROWS = [
  [1, -1, 1, 1, 1, 1, -0.5, 1, 1, 1, 1, -0.5, 1, 1, 1, 1],
  [...Array.from({ length: 13 }, () => 1), 2],
  [1.5, ...Array.from({ length: 12 }, () => 1), 1.5],
  [1.75, ...Array.from({ length: 11 }, () => 1), 2.25],
  [2.25, ...Array.from({ length: 10 }, () => 1), 2.75],
  [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25]
] as const

/** The arrows and the numpad to the right of the main block. */
const SIDE_ROWS = [
  [15.25, [1, 1, 1]],
  [15.25, [1, 1, 1, -0.25, 1, 1, 1, 1]],
  [15.25, [1, 1, 1, -0.25, 1, 1, 1, 1]],
  [18.5, [1, 1, 1, 1]],
  [16.25, [1, -1.25, 1, 1, 1, 1]],
  [15.25, [1, 1, 1, -0.25, 2, 1, 1]]
] as const

function toKeys(row: number, start: number, widths: readonly number[]): DeskKey[] {
  let column = start
  return widths.flatMap((width) => {
    const key = { row, column, width }
    column += Math.abs(width)
    return width > 0 ? [key] : []
  })
}

export const KEYBOARD_COLUMNS = 22.5

export const DESK_KEYS: readonly DeskKey[] = [
  ...MAIN_ROWS.flatMap((widths, row) => toKeys(row, 0, widths)),
  ...SIDE_ROWS.flatMap(([start, widths], row) => toKeys(row, start, widths))
]
