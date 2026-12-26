import { ArrowRightIcon } from "lucide-react"

import rivalEn from "@/assets/gitscout-rival-en.webp"
import rivalTr from "@/assets/gitscout-rival-tr.webp"
import sky from "@/assets/gitscout-sky.png"

import { GithubIcon } from "@/components/shared/icons/github"
import { GitscoutCard } from "@/features/projects/components/GitscoutCard"
import { GitscoutMascot } from "@/features/projects/components/GitscoutMascot"
import { STEP_WIDTH, STEPS } from "@/features/projects/constants/gitscout-scene.constants"
import { useGitscoutScene } from "@/features/projects/hooks/use-gitscout-scene"
import type { ProjectCoverProps } from "@/features/projects/types/project.types"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

const TIER_LABELS: Record<(typeof STEPS)[number]["tier"], { name: () => string; range: string }> = {
  bronze: { name: () => m.project_gitscout_bronze(), range: "30-64" },
  silver: { name: () => m.project_gitscout_silver(), range: "65-74" },
  gold: { name: () => m.project_gitscout_gold(), range: "75-89" },
  icon: { name: () => m.project_gitscout_icon(), range: "90+" }
}

/**
 * The mascot knocks a username out of the search bar, its pixels build the card, and the two climb from
 * bronze to gold together. Then a rival comes in for a duel.
 */
export function GitscoutCover({ playing }: ProjectCoverProps) {
  const sceneRef = useGitscoutScene(playing)

  return (
    <div className="project-cover">
      <div ref={sceneRef} className="project-cover-art gitscout-cover">
        <img src={sky} alt="" width={176} height={80} className="gitscout-sky" />
        {STEPS.map(({ tier, x, height }) => (
          <div
            key={tier}
            data-part="step"
            data-tier={tier}
            className="gitscout-step"
            style={{ height: `${height}em`, marginLeft: `${x - STEP_WIDTH / 2}em` }}
          >
            <span>{TIER_LABELS[tier].name()}</span>
            <small>{TIER_LABELS[tier].range}</small>
          </div>
        ))}
        <GitscoutCard />
        <img
          data-part="rival"
          src={getLocale() === "tr" ? rivalTr : rivalEn}
          alt=""
          width={510}
          height={750}
          className="gitscout-rival"
        />
        <div data-part="search" className="gitscout-search">
          <GithubIcon className="size-[1.7em] shrink-0" />
          <span className="gitscout-caret">omergulcicek</span>
          <span className="gitscout-submit">
            <ArrowRightIcon className="size-[1.3em]" strokeWidth={2.5} />
          </span>
        </div>
        <span data-part="versus" className="gitscout-versus">
          VS
        </span>
        <GitscoutMascot />
        <p data-part="build" className="gitscout-words">
          {m.project_gitscout_build()}
        </p>
        <p data-part="duel" className="gitscout-words" style={{ opacity: 0 }}>
          {m.project_gitscout_duel()}
        </p>
        <canvas />
      </div>
    </div>
  )
}
