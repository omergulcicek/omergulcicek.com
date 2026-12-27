import { useQuery } from "@tanstack/react-query"
import { StarIcon } from "lucide-react"
import { cn } from "cn"

import { siteConfig } from "@/config/site.config"

import { repoStarsQueryOptions } from "@/lib/repo-stars.queries"

import { headerButtonClass } from "@/components/layout/header-button.styles"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

/** The star in the header, with the count of this site's repo beside it once it is here. */
export function GithubStarButton() {
  const { data: stars } = useQuery(repoStarsQueryOptions)
  const hasStars = typeof stars === "number"

  return (
    <a
      href={siteConfig.links.repo}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(headerButtonClass, "group")}
    >
      <span className="sr-only">{m.github_star_link()}</span>
      <StarIcon
        aria-hidden
        className="size-3.5 fill-github-star text-github-star transition-[rotate,scale] duration-300 ease-out motion-safe:group-hover:scale-115 motion-safe:group-hover:rotate-72"
      />
      {/* An invisible "00" keeps the place of the count, so the menu does not move. */}
      <span aria-hidden className={cn("min-w-[2ch] tabular-nums", !hasStars && "invisible")}>
        {hasStars ? stars.toLocaleString(getLocale()) : "00"}
      </span>
      {hasStars ? <span className="sr-only">, {m.github_star_count({ count: stars })}</span> : null}
      <span className="sr-only"> ({m.projects_opens_new_tab()})</span>
    </a>
  )
}
