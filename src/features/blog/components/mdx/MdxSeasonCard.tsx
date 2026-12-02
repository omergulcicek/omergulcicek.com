import { PartyPopperIcon } from "lucide-react"

import { GitscoutCardFace } from "@/components/shared/GitscoutCardFace"
import { GitscoutVerifiedMark } from "@/components/shared/GitscoutVerifiedMark"
import { GitscoutNewYearDecorations } from "@/features/blog/icons/GitscoutNewYearDecorations"
import { GitscoutSnowCap } from "@/features/blog/icons/GitscoutSnowCap"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

type MdxSeasonCardProps = { locale: Locale }

/** `<SeasonCard>`: Gitscout's New Year card with snow settled on its top edge. CSS only. */
export function MdxSeasonCard({ locale }: MdxSeasonCardProps) {
  return (
    <div className="not-prose @container my-10 flex justify-center">
      <div className="gs-card-size">
        <div className="card-lift relative">
          <GitscoutCardFace
            locale={locale}
            variant="new-year"
            chip={
              <>
                <PartyPopperIcon aria-hidden className="size-3.5" />
                {m.gitscout_new_year({}, { locale })}
              </>
            }
            decorations={<GitscoutNewYearDecorations />}
            identity={
              <>
                <p className="flex items-center gap-1.5 text-xl leading-tight font-semibold">
                  Ömer Gülçiçek
                  <GitscoutVerifiedMark label={m.gitscout_verified({}, { locale })} />
                </p>
                <p className="gs-card-muted mt-1 text-xs">@omergulcicek</p>
                <p className="gs-card-accent mt-1 text-xs font-semibold">
                  {m.gitscout_new_year_wish({}, { locale })}
                </p>
              </>
            }
            footer={
              <>
                <span className="font-medium">{m.gitscout_title({}, { locale })}</span>
                <span className="gs-card-muted font-semibold tracking-wide">gitscout.io</span>
              </>
            }
          />
          <GitscoutSnowCap className="pointer-events-none absolute -inset-x-1.5 -top-3 h-10 w-[calc(100%+0.75rem)]" />
        </div>
      </div>
    </div>
  )
}
