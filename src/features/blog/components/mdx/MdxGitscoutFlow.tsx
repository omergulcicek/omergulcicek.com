import type { ReactNode } from "react"

import { CalendarRangeIcon, SearchIcon, SwordsIcon, TrophyIcon } from "lucide-react"

import { GitscoutCardFace } from "@/components/shared/GitscoutCardFace"
import { GitscoutVerifiedMark } from "@/components/shared/GitscoutVerifiedMark"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

type MdxGitscoutFlowProps = { locale: Locale }

const USERNAME = "omergulcicek"

function Step({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <li className="flex flex-col items-center gap-3">
      <div className="flex w-full items-center justify-center sm:h-66">{children}</div>
      <span className="text-sm text-muted-foreground">{caption}</span>
    </li>
  )
}

/**
 * `<GitscoutFlow>`: Gitscout in three steps, a username typed into the search, the card it
 * makes and what the card opens. It plays once on load in CSS, since it opens the post and is
 * in view from the start; with reduced motion every step simply shows its end state.
 */
export function MdxGitscoutFlow({ locale }: MdxGitscoutFlowProps) {
  const features = [
    { Icon: CalendarRangeIcon, label: m.gitscout_flow_recap({}, { locale }) },
    { Icon: SwordsIcon, label: m.gitscout_flow_duel({}, { locale }) },
    { Icon: TrophyIcon, label: m.gitscout_flow_league({}, { locale }) }
  ]

  return (
    <figure className="gs-flow not-prose my-8 rounded-xl border border-border p-4 sm:p-6">
      <figcaption className="sr-only">{m.gitscout_flow_alt({}, { locale })}</figcaption>
      <ol aria-hidden className="grid gap-6 sm:grid-cols-3 sm:gap-4">
        <Step caption={m.gitscout_flow_type({}, { locale })}>
          <div className="flex w-full max-w-52 items-center gap-2 rounded-full border border-border bg-background px-3 py-2 font-mono text-sm shadow-xs">
            <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
            <span className="gs-flow-typed overflow-hidden whitespace-nowrap">{USERNAME}</span>
            <span className="gs-flow-caret -ml-1.5 h-4 w-px bg-foreground" />
          </div>
        </Step>

        <Step caption={m.gitscout_flow_card({}, { locale })}>
          {/* The full card at 0.55 scale: zoom keeps its layout box small, unlike transform. */}
          <div className="gs-flow-card [zoom:0.55]">
            <GitscoutCardFace
              locale={locale}
              variant="new"
              chip={null}
              identity={
                <>
                  <p className="flex items-center gap-1.5 text-xl leading-tight font-semibold">
                    Ömer Gülçiçek
                    <GitscoutVerifiedMark label={m.gitscout_verified({}, { locale })} />
                  </p>
                  <p className="gs-card-muted mt-1 text-xs">@{USERNAME}</p>
                </>
              }
              footer={
                <>
                  <span className="font-medium">{m.gitscout_title({}, { locale })}</span>
                  <span className="gs-card-muted font-semibold tracking-wide">gitscout.io</span>
                </>
              }
            />
          </div>
        </Step>

        <Step caption={m.gitscout_flow_more({}, { locale })}>
          <ul className="flex w-full max-w-48 flex-col gap-2">
            {features.map(({ Icon, label }) => (
              <li
                key={label}
                className="gs-flow-feature flex items-center gap-2.5 rounded-lg border border-border bg-background px-3 py-2.5 text-sm font-medium"
              >
                <Icon className="size-4 shrink-0 text-brand" />
                {label}
              </li>
            ))}
          </ul>
        </Step>
      </ol>
    </figure>
  )
}
