export type Point = { x: number; y: number }

type DeskPoint = {
  /** Centimeters to the right of the monitor's center. */
  x: number
  /** Centimeters in front of the monitor. */
  z: number
  /** Centimeters above the desk. */
  h?: number
}

/** The desk cover is drawn from real sizes: where the eye is, in centimeters. */
const EYE = { distance: 200, height: 110 }
/** Units of the drawing per centimeter at the monitor. */
const SCALE = 5.2
const CENTER_X = 320
const HORIZON_Y = -326

const round = (value: number) => Math.round(value * 100) / 100

/** Where a point of the desk is in the drawing. Upright things keep their shape, like through a shift lens. */
export function deskPoint({ x, z, h = 0 }: DeskPoint): Point {
  const scale = (SCALE * EYE.distance) / (EYE.distance - z)
  return {
    x: round(CENTER_X + x * scale),
    y: round(HORIZON_Y + (EYE.height - h) * scale)
  }
}

/** A closed path through points of the desk. */
export function deskPath(points: readonly DeskPoint[]): string {
  return `M${points
    .map(deskPoint)
    .map(({ x, y }) => `${x} ${y}`)
    .join("L")}Z`
}

/** Turns a point around another one on the desk, in degrees; positive turns the right side away. */
export function turnOnDesk(point: DeskPoint, center: DeskPoint, degrees: number): DeskPoint {
  const angle = (degrees * Math.PI) / 180
  const x = point.x - center.x
  const z = point.z - center.z
  return {
    ...point,
    x: center.x + x * Math.cos(angle) + z * Math.sin(angle),
    z: center.z - x * Math.sin(angle) + z * Math.cos(angle)
  }
}
