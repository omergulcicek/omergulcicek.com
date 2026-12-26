/** Turkey stays on UTC+3 all year. */
const UTC_OFFSET_MS = 3 * 60 * 60 * 1000
const DAY_MS = 24 * 60 * 60 * 1000

export type Sky = {
  isDay: boolean
  /** How far the sun, or at night the moon, is on its way: 0 when it rises, 1 when it sets. */
  progress: number
}

/**
 * The sky over Sakarya. Sunrise and sunset follow the year between the longest and the shortest day
 * (about 05:30 to 20:35 and 08:20 to 17:35), a few minutes off at most times. Enough for a drawing.
 */
export function getSakaryaSky(timestamp: number): Sky {
  const local = new Date(timestamp + UTC_OFFSET_MS)
  const hour = local.getUTCHours() + local.getUTCMinutes() / 60
  const dayOfYear = (local.getTime() - Date.UTC(local.getUTCFullYear(), 0, 1)) / DAY_MS
  const winter = Math.cos((2 * Math.PI * (dayOfYear + 10)) / 365)
  const sunrise = 6.92 + 1.42 * winter
  const sunset = 19.08 - 1.5 * winter

  if (hour >= sunrise && hour < sunset) {
    return { isDay: true, progress: (hour - sunrise) / (sunset - sunrise) }
  }
  const sinceSunset = (hour - sunset + 24) % 24
  return { isDay: false, progress: sinceSunset / (24 - (sunset - sunrise)) }
}

/** The time in Sakarya, such as 23:14. */
export function formatSakaryaTime(timestamp: number) {
  return new Date(timestamp + UTC_OFFSET_MS).toISOString().slice(11, 16)
}
