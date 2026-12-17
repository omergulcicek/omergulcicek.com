import type { ReactNode } from "react"

import { cn } from "cn"

import { playerInitials, playerPhotoSlug } from "@/features/blog/helpers/player-photo"

/**
 * One line of a formation: player names, or the names with `width`, the share of the
 * pitch (in percent) the line spans, to draw a line narrower or wider than usual.
 */
type Line = readonly string[] | { players: readonly string[]; width: number }
type Lines = readonly Line[]

type MdxLineupProps = {
  title: string
  /** Such as "4-2-3-1"; shown beside the title. */
  formation: string
  /** Lines of player names from the goalkeeper forward; drawn with the attack on top. */
  lines: Lines
  /**
   * A second shape of the same players, such as the in-possession shape. The pitch then
   * moves between the two on a loop; with reduced motion it stays on the first. Give a
   * `formation` only when the shape's name changes.
   */
  shift?: { formation?: string; lines: Lines }
  /**
   * A folder under public with one photo per player, named after the player in lowercase
   * ASCII with dashes ("Barış Alper Yılmaz" → `baris-alper-yilmaz.webp`).
   */
  photos?: string
  /** Whether a public image exists; a player without a photo gets their initials instead. */
  hasImage?: (src: string) => boolean
  /** A note under the pitch, such as what the movement shows. */
  children?: ReactNode
}

type Spot = { x: number; y: number }

function linePlayers(line: Line) {
  return "players" in line ? line.players : line
}

/**
 * Each player's spot in percent of the pitch: lines spread bottom to top, and a line widens
 * with its player count, so a midfield two stays central while a back five spans the pitch.
 * `edge` keeps the goalkeeper and the front line that many percent from the pitch's ends.
 */
function placePlayers(lines: Lines, edge: number) {
  const spots = new Map<string, Spot>()
  const lastLine = Math.max(1, lines.length - 1)

  lines.forEach((line, lineIndex) => {
    const players = linePlayers(line)
    const y = 100 - edge - lineIndex * ((100 - 2 * edge) / lastLine)
    const gaps = players.length - 1
    const span = "width" in line ? line.width : Math.min(80, gaps * 22)
    players.forEach((name, playerIndex) => {
      const x = gaps === 0 ? 50 : 50 - span / 2 + playerIndex * (span / gaps)
      spots.set(name, { x, y })
    })
  })

  return spots
}

/**
 * `<Lineup>`: a starting eleven on a pitch, drawn with HTML so the names stay text. Players
 * are listed from the attack down to the goalkeeper. With `shift`, each player glides between
 * its two spots with CSS only, so the post needs no script.
 */
export function MdxLineup({
  title,
  formation,
  lines,
  shift,
  photos,
  hasImage = () => true,
  children
}: MdxLineupProps) {
  // A photo makes each player taller, so the first and last lines keep further from the edge.
  const edge = photos ? 14 : 10
  const first = placePlayers(lines, edge)
  const second = shift ? placePlayers(shift.lines, edge) : first
  const players = [...lines].reverse().flatMap(linePlayers)
  const nextFormation = shift?.formation

  return (
    <figure className="not-prose my-6 flex flex-col gap-4 rounded-xl border border-border p-2 sm:p-4">
      <figcaption className="flex items-baseline justify-between gap-3 px-1 sm:px-0">
        <span className="text-sm font-medium">{title}</span>
        {nextFormation ? (
          <span className="text-xs text-muted-foreground tabular-nums">
            <span className="sr-only">
              {formation}, {nextFormation}
            </span>
            {/* Both labels share one cell and trade places in step with the players. */}
            <span aria-hidden className="grid justify-items-end">
              <span className="col-start-1 row-start-1 animate-lineup-label-first motion-reduce:animate-none">
                {formation}
              </span>
              <span className="col-start-1 row-start-1 animate-lineup-label-second motion-reduce:hidden">
                {nextFormation}
              </span>
            </span>
          </span>
        ) : (
          <span className="text-xs text-muted-foreground tabular-nums">{formation}</span>
        )}
      </figcaption>
      <div
        className={cn(
          "relative aspect-4/5 overflow-hidden rounded-lg bg-pitch",
          photos ? "sm:aspect-4/3" : "sm:aspect-video"
        )}
      >
        {/* Pitch markings: decoration, so screen readers skip them. */}
        <span aria-hidden className="absolute inset-x-0 top-1/2 border-t border-pitch-line" />
        <span
          aria-hidden
          className="absolute top-1/2 left-1/2 size-20 -translate-1/2 rounded-full border border-pitch-line"
        />
        <span
          aria-hidden
          className="absolute bottom-0 left-1/2 h-1/6 w-2/5 -translate-x-1/2 border border-b-0 border-pitch-line"
        />
        <span
          aria-hidden
          className="absolute top-0 left-1/2 h-1/6 w-2/5 -translate-x-1/2 border border-t-0 border-pitch-line"
        />
        <ul>
          {players.map((name) => {
            const from = first.get(name) ?? { x: 50, y: 50 }
            const to = second.get(name) ?? from
            const [givenName = name, ...rest] = name.split(" ")
            const photo = photos ? `${photos}/${playerPhotoSlug(name)}.webp` : null
            const position: Record<string, string> = {
              "--x1": `${from.x}%`,
              "--y1": `${from.y}%`,
              "--x2": `${to.x}%`,
              "--y2": `${to.y}%`,
              left: `${from.x}%`,
              top: `${from.y}%`
            }

            return (
              <li
                key={name}
                style={position}
                className={cn(
                  "absolute flex -translate-1/2 flex-col items-center gap-1",
                  shift && "animate-lineup-shift motion-reduce:animate-none"
                )}
              >
                {photo && hasImage(photo) ? (
                  // The name beside it says who this is, so the photo itself is decorative.
                  <img
                    src={photo}
                    alt=""
                    width={36}
                    height={36}
                    loading="lazy"
                    decoding="async"
                    className="size-9 rounded-full bg-background shadow-sm"
                  />
                ) : photo ? (
                  <span
                    aria-hidden
                    className="flex size-9 items-center justify-center rounded-full bg-background text-xs font-medium text-muted-foreground shadow-sm"
                  >
                    {playerInitials(name)}
                  </span>
                ) : null}
                <span className="rounded-full bg-background px-1 py-1 text-xs font-medium whitespace-nowrap text-foreground shadow-sm sm:px-2">
                  {/* Only the first name shows, so a back five fits on one row; screen readers still hear the full name. */}
                  {givenName}
                  {rest.length > 0 ? <span className="sr-only"> {rest.join(" ")}</span> : null}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
      {children ? (
        <div className="px-1 text-xs text-pretty text-muted-foreground sm:px-0">{children}</div>
      ) : null}
    </figure>
  )
}
