import { useId } from "react"
import type { CSSProperties, ReactNode } from "react"

import { PlayerPhoto } from "@/features/blog/components/mdx/PlayerPhoto"
import type { GetPostImage } from "@/features/blog/components/mdx/post-image.types"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

/** A line of players, with the share of the pitch it spans in percent when it is not the usual one. */
type Line = readonly string[] | { players: readonly string[]; width: number }

type LineupProps = {
  title: string
  /** Such as "4-2-3-1". */
  formation: string
  /** From the goalkeeper forward. */
  lines: readonly Line[]
  /** Where the same players move to. It has a `formation` only when the shape's name changes. */
  shift?: { formation?: string; lines: readonly Line[] }
  photos?: string
  getImage: GetPostImage
  locale: Locale
  /** What the move shows. */
  children?: ReactNode
}

/** How far the goalkeeper and the front line stay from the ends of the pitch, in percent. */
const EDGE = 11
/** The share of the pitch between two players of a line, up to a line's largest width. */
const PLAYER_GAP = 22
const MAX_LINE_WIDTH = 80

const getPlayers = (line: Line) => ("players" in line ? line.players : line)

/** The spot of every player in percent of the pitch, the attack at the top. */
function placePlayers(lines: readonly Line[]) {
  const lineGap = (100 - 2 * EDGE) / Math.max(1, lines.length - 1)

  return new Map(
    lines.flatMap((line, lineIndex) => {
      const players = getPlayers(line)
      const gaps = players.length - 1
      const width = "width" in line ? line.width : Math.min(MAX_LINE_WIDTH, gaps * PLAYER_GAP)

      return players.map(
        (name, index) =>
          [
            name,
            {
              x: gaps === 0 ? 50 : 50 - width / 2 + (index * width) / gaps,
              y: 100 - EDGE - lineIndex * lineGap
            }
          ] as const
      )
    })
  )
}

/**
 * `<Lineup>`: a starting eleven on its pitch. With `shift`, two radio buttons move the players
 * between the two shapes, in CSS alone.
 */
export function Lineup({
  title,
  formation,
  lines,
  shift,
  photos,
  getImage,
  locale,
  children
}: LineupProps) {
  const name = useId()
  const first = placePlayers(lines)
  const second = shift ? placePlayers(shift.lines) : first
  const options = [formation, shift?.formation ?? m.post_lineup_shift({}, { locale })]

  return (
    <figure className="lineup not-prose flex flex-col gap-3 text-sm">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <span className="font-medium">{title}</span>
        {shift ? (
          <span role="radiogroup" aria-label={title} className="flex rounded-lg bg-card p-0.5">
            {options.map((option, index) => (
              <label
                key={index}
                className="cursor-pointer rounded-md px-2.5 py-1 font-mono text-mono-sm text-muted-foreground transition-colors duration-150 ease-out has-checked:bg-secondary has-checked:text-foreground has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50"
              >
                <input
                  type="radio"
                  name={name}
                  data-shape={index}
                  defaultChecked={index === 0}
                  className="sr-only"
                />
                {option}
              </label>
            ))}
          </span>
        ) : (
          <span className="font-mono text-mono-sm text-muted-foreground">{formation}</span>
        )}
      </figcaption>
      <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-card sm:aspect-4/3">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
          className="absolute inset-0 size-full fill-none stroke-foreground/10 *:[vector-effect:non-scaling-stroke]"
        >
          <path d="M0 50H100M30 0V16H70V0M30 100V84H70V100M41 0V6H59V0M41 100V94H59V100" />
        </svg>
        <span
          aria-hidden
          className="absolute top-1/2 left-1/2 size-24 -translate-1/2 rounded-full border border-foreground/10"
        />
        <ul>
          {[...lines]
            .reverse()
            .flatMap(getPlayers)
            .map((player) => {
              const from = first.get(player) ?? { x: 50, y: 50 }
              const to = second.get(player) ?? from
              const [givenName, ...rest] = player.split(" ")
              const style: CSSProperties & Record<`--${string}`, string> = {
                "--x1": `${from.x}%`,
                "--y1": `${from.y}%`,
                "--x2": `${to.x}%`,
                "--y2": `${to.y}%`
              }

              return (
                <li
                  key={player}
                  style={style}
                  className="lineup-player absolute flex -translate-1/2 flex-col items-center gap-1"
                >
                  <PlayerPhoto name={player} folder={photos} getImage={getImage} />
                  {/* First names only, so a back five fits; a screen reader hears the full name. */}
                  <span className="text-xs whitespace-nowrap">
                    {givenName}
                    <span className="sr-only"> {rest.join(" ")}</span>
                  </span>
                </li>
              )
            })}
        </ul>
      </div>
      {children ? (
        <div className="text-balance text-muted-foreground [&_blockquote]:contents">{children}</div>
      ) : null}
    </figure>
  )
}
