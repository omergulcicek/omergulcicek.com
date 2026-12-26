/** Head, body and limbs of the manual's helper as lines: `[path, width]`. */
const LIMBS = [
  ["M0-90V-58", 34],
  ["M-8.500-56V-8M8.500-56V-8", 15],
  ["M-8.500-5.500H-2M8.500-5.500H15", 10],
  ["M12-92L24-112L30-136M-12-92L-24-112L-30-136", 10],
  ["M30-136h.01M-30-136h.01", 14]
] as const
/** Black lines under narrower white ones, so the limbs join into one body. */
const LINE = 7

/** The helper of the manual cheers: its head is a keyboard key. It stands on 0,0. */
export function ManualFigure() {
  return (
    <>
      {LIMBS.map(([d, width]) => (
        <path key={d} d={d} fill="none" strokeWidth={width + LINE} />
      ))}
      {LIMBS.map(([d, width]) => (
        <path key={d} d={d} fill="none" stroke="var(--paper)" strokeWidth={width} />
      ))}
      <path
        d="M-1.900-144.100L19.700-136.300L23.200-111.800L2.200-95L-23.200-104.200L-19.700-129.700Z"
        strokeWidth="5"
      />
      <path
        d="M-19.700-129.700L1.900-121.900L19.700-136.300M1.900-121.900L2.200-95"
        strokeWidth="2.600"
      />
      <path
        d="M7.700-116.800L7.900-113.100M15.300-122.900L15.600-119.400M8.100-107.900Q12.400-105.500 17-114.300"
        fill="none"
        strokeWidth="3.600"
      />
    </>
  )
}
