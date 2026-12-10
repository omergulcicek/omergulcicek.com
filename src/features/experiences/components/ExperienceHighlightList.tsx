import { ArrowUpRightIcon } from "lucide-react"
import { cn } from "cn"

import type { Me } from "@/schemas/me.schema"

import { localize } from "@/helpers/localize"

type Highlights = Me["experiences"][number]["highlights"]
type Highlight = Highlights[number]
type ProjectGroup = Extract<Highlight, { project: string }>
type Item = Exclude<Highlight, ProjectGroup>

const listClass =
  "flex list-disc flex-col gap-2 pl-4 text-sm text-pretty text-foreground marker:text-muted-foreground"

function isProjectGroup(highlight: Highlight): highlight is ProjectGroup {
  return "project" in highlight
}

function isItem(highlight: Highlight): highlight is Item {
  return !isProjectGroup(highlight)
}

function ItemList({ items }: { items: Item[] }) {
  return (
    <ul className={listClass}>
      {items.map((item) => (
        <li key={item.en}>{localize(item)}</li>
      ))}
    </ul>
  )
}

/**
 * The highlights of one role: a plain list, or, for work spread across projects, one small
 * heading per project (its logo and a link to it) with that project's items below.
 */
export function ExperienceHighlightList({ highlights }: { highlights: Highlights }) {
  const groups = highlights.filter(isProjectGroup)

  if (groups.length === 0) {
    return <ItemList items={highlights.filter(isItem)} />
  }

  return (
    <div className="flex flex-col gap-4">
      {groups.map((group) => (
        <div key={group.project} className="flex flex-col gap-2">
          <h3 className="flex items-center gap-2 text-sm font-medium">
            <img
              src={group.logo}
              alt=""
              width={16}
              height={16}
              loading="lazy"
              decoding="async"
              // A small radius: Gitscout's logo carries its own rounded frame, which more would clip.
              className={cn(
                "size-4 rounded-xs object-cover",
                group.bordered && "border border-border"
              )}
            />
            <a
              href={group.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-0.5 underline-offset-4 hover:underline"
            >
              {group.project}
              <ArrowUpRightIcon
                aria-hidden
                className="size-3.5 text-muted-foreground transition-[translate] duration-150 ease-out motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </a>
          </h3>
          <ItemList items={group.items} />
        </div>
      ))}
    </div>
  )
}
