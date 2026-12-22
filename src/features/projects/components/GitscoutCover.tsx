import { ArrowRightIcon } from "lucide-react"

import { GithubIcon } from "@/components/shared/icons/github"
import { GitscoutCard } from "@/features/projects/components/GitscoutCard"
import type { CardTier } from "@/features/projects/helpers/gitscout-timeline"
import { useGitscoutScene } from "@/features/projects/hooks/use-gitscout-scene"
import type { ProjectCoverProps } from "@/features/projects/types/project.types"
import * as m from "@/paraglide/messages.js"

const getTiers = (): { tier: CardTier; name: string; range: string }[] => [
  { tier: "bronze", name: m.project_gitscout_bronze(), range: "0-64" },
  { tier: "silver", name: m.project_gitscout_silver(), range: "65-74" },
  { tier: "gold", name: m.project_gitscout_gold(), range: "75-89" }
]

/** A username is entered, its contributions build the card, and the card climbs to its tier. */
export function GitscoutCover({ playing }: ProjectCoverProps) {
  const sceneRef = useGitscoutScene(playing)

  return (
    <div className="project-cover">
      <div ref={sceneRef} className="project-cover-art gitscout-cover">
        <canvas />
        {getTiers().map(({ tier, name, range }) =>
          [
            { side: "start", text: name },
            { side: "end", text: range }
          ].map(({ side, text }) => (
            <div
              key={`${tier}-${side}`}
              data-part="tier"
              data-tier={tier}
              data-side={side}
              className="gitscout-tier"
            >
              <span>{text}</span>
            </div>
          ))
        )}
        <GitscoutCard />
        <div data-part="search" className="gitscout-search">
          <GithubIcon className="size-[1.7em] shrink-0" />
          <span className="gitscout-caret">omergulcicek</span>
          <span data-part="submit" className="gitscout-submit">
            <ArrowRightIcon className="size-[1.3em]" strokeWidth={2.5} />
          </span>
        </div>
      </div>
    </div>
  )
}
