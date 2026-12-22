import { PlayerPhoto } from "@/features/blog/components/mdx/PlayerPhoto"
import type { GetPostImage } from "@/features/blog/components/mdx/post-image.types"

type SquadProps = {
  title: string
  /** Such as "28 oyuncu". */
  summary?: string
  groups: readonly {
    label: string
    players: readonly { name: string; role?: string }[]
  }[]
  photos?: string
  getImage: GetPostImage
}

/** `<Squad>`: the players of a team by position. */
export function Squad({ title, summary, groups, photos, getImage }: SquadProps) {
  return (
    <figure className="not-prose text-sm">
      <figcaption className="flex items-baseline justify-between gap-4 pb-3">
        <span className="font-medium">{title}</span>
        {summary ? (
          <span className="font-mono text-mono-sm text-muted-foreground">{summary}</span>
        ) : null}
      </figcaption>
      <dl>
        {groups.map(({ label, players }) => (
          <div key={label} className="grid gap-x-6 gap-y-3 border-t py-4 sm:grid-cols-[6rem_1fr]">
            <dt className="flex items-baseline gap-2 sm:h-9 sm:items-center">
              {label}
              <span className="font-mono text-mono-sm text-muted-foreground tabular-nums">
                {players.length}
              </span>
            </dt>
            <dd>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
                {players.map(({ name, role }) => (
                  <li key={name} className="flex min-w-0 items-center gap-2.5">
                    <PlayerPhoto name={name} folder={photos} getImage={getImage} />
                    <span className="flex min-w-0 flex-col leading-snug">
                      <span className="text-balance">{name}</span>
                      {role ? <span className="text-xs text-muted-foreground">{role}</span> : null}
                    </span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}
