import { GitscoutIcon } from "@/components/shared/icons/gitscout"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

/** The name with the verified seal, and the handle. */
export function GitscoutIdentity({ locale }: { locale: Locale }) {
  return (
    <>
      <p className="flex items-center gap-1.5 text-xl leading-tight font-semibold">
        Ömer Gülçiçek
        <svg
          viewBox="0 0 24 24"
          role="img"
          aria-label={m.gitscout_verified({}, { locale })}
          className="size-4.5 shrink-0"
        >
          <path
            className="fill-(--gs-verified)"
            d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
          />
          <path
            d="m9 12 2 2 4-4"
            fill="none"
            className="stroke-white"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </p>
      <p className="gs-card-muted mt-1 text-xs">@omergulcicek</p>
    </>
  )
}

/** The line every card is signed with. */
export function GitscoutSignature({ locale }: { locale: Locale }) {
  return (
    <>
      <span className="font-medium">{m.gitscout_player_title({}, { locale })}</span>
      <span className="gs-card-muted flex items-center gap-1.5 font-semibold tracking-wide">
        <GitscoutIcon className="size-3" />
        gitscout.io
      </span>
    </>
  )
}
