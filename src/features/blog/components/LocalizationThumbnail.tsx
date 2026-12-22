import { cn } from "cn"

/**
 * The Turkish İ, the Chinese 文 and the Arabic ع. Their outlines come unchanged from the bold
 * Noto Sans, Noto Sans SC and Noto Sans Arabic (SIL Open Font License), so no font has to load.
 */
const TILES = [
  {
    script: "latin",
    tile: { x: 0, y: 0, width: 20, height: 44 },
    letter: "translate(10 22) scale(0.312)",
    path: "M16.2 46.5H-16.3V37.9L-7.6 33.9V-12.4L-16.3 -16.4V-25H16.2V-16.4L7.5 -12.4V33.9L16.2 37.9ZM0.1 -46.5Q3.4 -46.5 5.9 -44.9Q8.3 -43.3 8.3 -39Q8.3 -35 5.9 -33.4Q3.4 -31.8 0.1 -31.8Q-3.3 -31.8 -5.7 -33.4Q-8.1 -35 -8.1 -39Q-8.1 -43.3 -5.7 -44.9Q-3.3 -46.5 0.1 -46.5Z"
  },
  {
    script: "han",
    tile: { x: 22, y: 0, width: 22, height: 21 },
    letter: "translate(33 10.5) scale(0.169)",
    path: "M19 -23.9 31.4 -20.6Q25.4 -2.3 15.6 10.9Q5.8 24.2 -8.1 33.1Q-22 42 -40.4 47.4Q-41 45.9 -42.3 43.8Q-43.6 41.7 -45 39.6Q-46.5 37.5 -47.7 36.1Q-29.9 31.7 -16.8 24Q-3.7 16.3 5.1 4.5Q14 -7.3 19 -23.9ZM-19.7 -23.2Q-14.5 -8.6 -5.4 3.2Q3.7 15 17 23.2Q30.2 31.5 47.7 35.5Q46.4 36.8 44.9 38.9Q43.3 40.9 41.9 43Q40.5 45.1 39.6 46.7Q21.2 41.8 7.8 32.7Q-5.7 23.6 -15.1 10.4Q-24.5 -2.8 -30.8 -19.8ZM-45.8 -29.5H45.8V-17.8H-45.8ZM-9 -43.6 3.8 -47.4Q5.9 -43.9 7.8 -39.6Q9.8 -35.3 10.7 -32.2L-2.9 -27.9Q-3.6 -31 -5.4 -35.5Q-7.1 -39.9 -9 -43.6Z"
  },
  {
    script: "arabic",
    tile: { x: 22, y: 23, width: 22, height: 21 },
    letter: "translate(33 33.5) scale(0.173)",
    path: "M4.1 47.6Q-2.6 47.6 -8.9 46Q-15.3 44.4 -20.4 41Q-25.5 37.5 -28.5 32.1Q-31.5 26.7 -31.5 19.1Q-31.5 10.9 -28.2 4.1Q-24.9 -2.8 -18.9 -8.1Q-12.9 -13.4 -4.6 -16.9Q3.6 -20.5 13.4 -22L16.8 -8.8Q7.9 -7.2 1.5 -4.6Q-5 -2 -9.2 1.5Q-13.4 5 -15.4 9.1Q-17.5 13.1 -17.5 17.6Q-17.5 21.2 -16.1 23.9Q-14.8 26.6 -12.5 28.5Q-10.2 30.3 -7.4 31.5Q-4.6 32.6 -1.6 33.1Q1.4 33.6 4.1 33.6Q11 33.6 17 32.3Q22.9 31 27.4 29.1L31.4 42Q29 43.2 24.7 44.5Q20.4 45.8 15 46.7Q9.6 47.6 4.1 47.6ZM-15.8 -7.8Q-19.3 -9.2 -22.2 -11.8Q-25.2 -14.4 -26.9 -18.2Q-28.7 -22.1 -28.7 -27.1Q-28.7 -33.4 -25.4 -38Q-22.1 -42.6 -16.6 -45.1Q-11.1 -47.6 -4.6 -47.6Q-1.4 -47.6 1.4 -47.2Q4.1 -46.8 7 -46L4.8 -32.7Q2.8 -33.2 0.5 -33.5Q-1.7 -33.8 -3.4 -33.8Q-6.9 -33.8 -9.4 -32.8Q-12 -31.8 -13.3 -29.9Q-14.7 -28.1 -14.7 -25.6Q-14.7 -23.6 -13.4 -21.8Q-12.2 -20 -10.2 -18.6Q-8.2 -17.3 -5.8 -16.4Q-3.4 -15.6 -1.1 -15.5Z"
  }
]

/** Three alphabets on one board, with the Turkish letter as the largest. */
export function LocalizationThumbnail() {
  return (
    <g className="localization-thumbnail">
      {TILES.map(({ script, tile, letter, path }, level) => (
        <g key={script} className={cn("part", script)} style={{ "--level": level }}>
          <rect {...tile} rx="5" className="tile" />
          <path d={path} transform={letter} className="letter" />
        </g>
      ))}
    </g>
  )
}
