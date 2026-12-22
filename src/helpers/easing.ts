type Easing = (progress: number) => number

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

export const lerp = (from: number, to: number, progress: number) => from + (to - from) * progress

/** How far `time` is between two moments, from 0 to 1. */
export const segment = (time: number, from: number, to: number) =>
  clamp((time - from) / (to - from))

export const linear: Easing = (progress) => progress
export const easeOut: Easing = (progress) => 1 - (1 - progress) ** 4
export const easeInOut: Easing = (progress) =>
  progress < 0.5 ? 8 * progress ** 4 : 1 - (-2 * progress + 2) ** 4 / 2
/** The gentlest start and stop, for long moves that must not seem to jump. */
export const easeInOutSine: Easing = (progress) => (1 - Math.cos(Math.PI * progress)) / 2

type Keyframe = [time: number, value: number, easing?: Easing]

/** The value at `time`; each keyframe names the easing that leads into it. */
export function keyframes(time: number, frames: readonly Keyframe[]): number {
  let previous: Keyframe | undefined
  for (const frame of frames) {
    const [at, value, easing = easeInOut] = frame
    if (time <= at) {
      if (!previous) return value
      return lerp(previous[1], value, easing(segment(time, previous[0], at)))
    }
    previous = frame
  }
  return previous?.[1] ?? 0
}
