import { cn } from "cn"

import { TIER_LIST_LOGOS } from "@/features/blog/constants/tier-list-logos.constants"
import type { TierListLogo } from "@/features/blog/constants/tier-list-logos.constants"

type TierItem = {
  name: string
  /** A key of TIER_LIST_LOGOS; an unknown or missing key shows the name alone. */
  logo?: string
  /** The score shown beside the name, such as a satisfaction percentage. */
  display?: string
}

type Tier = {
  tier: string
  items: readonly TierItem[]
}

type MdxTierListProps = {
  title: string
  description?: string
  tiers: readonly Tier[]
}

// The usual tier-list colors, warm at the top. A tier outside S to C falls back to a quiet fill.
const TIER_CLASS: Record<string, string> = {
  S: "bg-tier-s text-tier-foreground",
  A: "bg-tier-a text-tier-foreground",
  B: "bg-tier-b text-tier-foreground",
  C: "bg-tier-c text-tier-foreground"
}

function isLogo(logo: string): logo is TierListLogo {
  return Object.hasOwn(TIER_LIST_LOGOS, logo)
}

function getLogo(logo: string | undefined) {
  return logo && isLogo(logo) ? TIER_LIST_LOGOS[logo] : null
}

/**
 * `<TierList>`: tools grouped into lettered tiers, one row per tier, each tool as a chip with
 * its logo, name and score. The rows sit flush like a classic tier list. Plain lists, so a
 * screen reader reads every tier and its tools in order.
 */
export function MdxTierList({ title, description, tiers }: MdxTierListProps) {
  return (
    <figure className="not-prose my-6 flex flex-col gap-4 rounded-xl border border-border p-4">
      <figcaption className="flex flex-col gap-1">
        <span className="text-sm font-medium">{title}</span>
        {description ? <span className="text-xs text-muted-foreground">{description}</span> : null}
      </figcaption>
      <ul className="flex flex-col gap-px overflow-hidden rounded-md border border-border bg-border">
        {tiers.map(({ tier, items }) => (
          <li key={tier} className="grid grid-cols-[2.5rem_1fr] bg-muted sm:grid-cols-[3rem_1fr]">
            <span
              className={cn(
                "flex items-center justify-center text-base font-semibold",
                TIER_CLASS[tier] ?? "bg-muted"
              )}
            >
              {tier}
            </span>
            <ul className="flex flex-wrap items-center gap-2 p-2">
              {items.map(({ name, logo, display }) => (
                <li
                  key={name}
                  className="flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-xs"
                >
                  {getLogo(logo)}
                  <span className="text-foreground">{name}</span>
                  {display ? (
                    <span className="text-muted-foreground tabular-nums">{display}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </figure>
  )
}
