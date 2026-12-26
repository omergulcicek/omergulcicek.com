import type { ReactNode } from "react"

import { CalendarRangeIcon, SearchIcon, SwordsIcon, TrophyIcon } from "lucide-react"

import { GitscoutCardFace } from "@/features/blog/components/gitscout/GitscoutCardFace"
import {
  GitscoutIdentity,
  GitscoutSignature
} from "@/features/blog/components/gitscout/GitscoutCardParts"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

const FEATURES = [
  { Icon: CalendarRangeIcon, label: m.gitscout_flow_recap },
  { Icon: SwordsIcon, label: m.gitscout_flow_duel },
  { Icon: TrophyIcon, label: m.gitscout_flow_league }
]

function Step({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <li className="flex flex-col items-center gap-3">
      <div className="flex w-full items-center justify-center sm:h-66">{children}</div>
      <span className="text-sm text-muted-foreground">{caption}</span>
    </li>
  )
}

/**
 * `<GitscoutFlow>`: Gitscout in three steps, a username typed into the search, the card it makes
 * and what the card opens. It opens the post, so it plays once on load; with reduced motion every
 * step shows its end.
 */
export function GitscoutFlow({ locale }: { locale: Locale }) {
  return (
    <figure className="not-prose rounded-xl border p-4 sm:p-6">
      <figcaption className="sr-only">{m.gitscout_flow_alt({}, { locale })}</figcaption>
      <ol aria-hidden className="grid gap-6 sm:grid-cols-3 sm:gap-4">
        <Step caption={m.gitscout_flow_type({}, { locale })}>
          <div className="flex w-full max-w-52 items-center gap-2 rounded-full border bg-card px-3 py-2 font-mono text-sm">
            <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
            <span className="gs-flow-typed overflow-hidden whitespace-nowrap">omergulcicek</span>
          </div>
        </Step>
        <Step caption={m.gitscout_flow_card({}, { locale })}>
          {/* Unlike a transform, zoom also makes the room the card takes smaller. */}
          <div className="gs-flow-card [zoom:0.55]">
            <GitscoutCardFace
              locale={locale}
              variant="new"
              identity={<GitscoutIdentity locale={locale} />}
              footer={<GitscoutSignature locale={locale} />}
            />
          </div>
        </Step>
        <Step caption={m.gitscout_flow_more({}, { locale })}>
          <ul className="flex w-full max-w-48 flex-col gap-2">
            {FEATURES.map(({ Icon, label }, index) => (
              <li
                key={index}
                className="gs-flow-feature flex items-center gap-2.5 rounded-lg border bg-card px-3 py-2.5 text-sm font-medium"
              >
                <Icon className="size-4 shrink-0 text-brand" />
                {label({}, { locale })}
              </li>
            ))}
          </ul>
        </Step>
      </ol>
    </figure>
  )
}
