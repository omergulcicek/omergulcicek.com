import { cn } from "cn"

import { playerInitials, playerPhotoSlug } from "@/features/blog/helpers/player-photo"

type Position = "goalkeeper" | "defender" | "midfielder" | "forward"

type SquadPlayer = {
  name: string
  /** The exact role, such as "Sağ bek"; shown under the name. */
  role?: string
}

type SquadGroup = {
  /** Sets the group's color; the label names it, such as "Defans". */
  position: Position
  label: string
  players: readonly SquadPlayer[]
}

type MdxSquadProps = {
  title: string
  /** Such as "28 oyuncu"; shown beside the title. */
  summary?: string
  groups: readonly SquadGroup[]
  /** A folder under public with one photo per player, named as in `<Lineup>`. */
  photos?: string
  /** Whether a public image exists; a player without a photo gets their initials instead. */
  hasImage?: (src: string) => boolean
}

// Full class names, so Tailwind finds them in the source.
const POSITION_STYLES: Record<Position, { row: string; dot: string; ring: string }> = {
  goalkeeper: {
    row: "bg-position-goalkeeper/10",
    dot: "bg-position-goalkeeper",
    ring: "ring-position-goalkeeper"
  },
  defender: {
    row: "bg-position-defender/10",
    dot: "bg-position-defender",
    ring: "ring-position-defender"
  },
  midfielder: {
    row: "bg-position-midfielder/10",
    dot: "bg-position-midfielder",
    ring: "ring-position-midfielder"
  },
  forward: {
    row: "bg-position-forward/10",
    dot: "bg-position-forward",
    ring: "ring-position-forward"
  }
}

/**
 * `<Squad>`: a squad as four groups of player cards, from goalkeepers to forwards. The color
 * only repeats what each group's label already says: yellow goalkeepers, blue defenders, green
 * midfielders, red forwards. Each group's row is tinted with its color.
 */
export function MdxSquad({ title, summary, groups, photos, hasImage = () => true }: MdxSquadProps) {
  return (
    <figure className="not-prose my-6 flex flex-col gap-3 rounded-xl border border-border p-3 sm:p-4">
      <figcaption className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium">{title}</span>
        {summary ? (
          <span className="text-xs text-muted-foreground tabular-nums">{summary}</span>
        ) : null}
      </figcaption>
      {groups.map(({ position, label, players }) => {
        const styles = POSITION_STYLES[position]

        return (
          <section key={label} className={cn("flex flex-col gap-3 rounded-lg p-3", styles.row)}>
            <h3 className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <span aria-hidden className={cn("size-2 rounded-full", styles.dot)} />
              {label}
              <span className="tabular-nums">{players.length}</span>
            </h3>
            <ul className="grid grid-cols-3 gap-x-3 gap-y-4 sm:grid-cols-5">
              {players.map(({ name, role }) => {
                const photo = photos ? `${photos}/${playerPhotoSlug(name)}.webp` : null

                return (
                  <li key={name} className="flex flex-col items-center gap-2 text-center">
                    <span
                      aria-hidden
                      className={cn(
                        "flex size-12 items-center justify-center overflow-hidden rounded-full bg-background text-sm font-medium text-muted-foreground ring-2",
                        styles.ring
                      )}
                    >
                      {photo && hasImage(photo) ? (
                        <img
                          src={photo}
                          alt=""
                          width={48}
                          height={48}
                          loading="lazy"
                          decoding="async"
                          className="size-12"
                        />
                      ) : (
                        playerInitials(name)
                      )}
                    </span>
                    <span className="flex flex-col">
                      <span className="text-xs text-pretty text-foreground">{name}</span>
                      {role ? <span className="text-xs text-muted-foreground">{role}</span> : null}
                    </span>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </figure>
  )
}
