import { cn } from "cn"

import { FigureTitle } from "@/features/blog/components/mdx/FigureTitle"
import { POST_LOGOS } from "@/features/blog/constants/post-logos.constants"

type TierListProps = {
  title: string
  description?: string
  tiers: readonly {
    tier: string
    items: readonly {
      name: string
      /** A key of `POST_LOGOS`. */
      logo?: string
      /** The score beside the name, such as "%91". */
      display?: string
    }[]
  }[]
}

/** The usual colors of a tier list. A tier past these gets a quiet tile. */
const TILE_CLASSES: Partial<Record<string, string>> = {
  S: "bg-tier-s text-tier-foreground",
  A: "bg-tier-a text-tier-foreground",
  B: "bg-tier-b text-tier-foreground",
  C: "bg-tier-c text-tier-foreground"
}

/** `<TierList>`: tools grouped into lettered tiers, each with its logo and score. */
export function TierList({ title, description, tiers }: TierListProps) {
  return (
    <figure className="not-prose flex flex-col gap-3">
      <FigureTitle title={title} description={description} />
      <ul className="flex flex-col">
        {tiers.map(({ tier, items }) => (
          <li
            key={tier}
            className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-4 border-b py-3 last:border-b-0"
          >
            <span
              className={cn(
                "grid size-8 place-items-center rounded-md font-mono text-sm font-medium",
                TILE_CLASSES[tier] ?? "bg-secondary text-foreground"
              )}
            >
              {tier}
            </span>
            <ul className="grid gap-x-6 text-sm min-[24rem]:grid-cols-2 sm:grid-cols-3">
              {items.map(({ name, logo = "", display }) => {
                const Logo = POST_LOGOS[logo]

                return (
                  <li key={name} className="flex min-h-8 items-center gap-2">
                    <span aria-hidden className="grid size-4 shrink-0 place-items-center">
                      {Logo ? (
                        <Logo className="size-full" />
                      ) : (
                        <span className="size-1 rounded-full bg-muted-foreground" />
                      )}
                    </span>
                    <span className="min-w-0">{name}</span>
                    {display ? (
                      <span className="font-mono text-mono-sm text-muted-foreground tabular-nums">
                        {display}
                      </span>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          </li>
        ))}
      </ul>
    </figure>
  )
}
