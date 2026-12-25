import type { ReactNode } from "react"

import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

type GitscoutCardFaceProps = {
  locale: Locale
  variant: "old" | "new" | "new-year"
  /** For a card above the fold: its photo loads right away. */
  priority?: boolean
  /** The label in the top right corner; the tier when left out, none when `null`. */
  chip?: ReactNode
  /** Drawn behind the text, over the dotted texture. */
  decorations?: ReactNode
  /** What sits under the portrait: the name and the lines below it. */
  identity: ReactNode
  /** The band at the bottom of the card. */
  footer: ReactNode
}

const AVATAR = "/img/gitscout-avatar.webp"

/** The old card colored each stat by its tier; the new one prints them in the card's ink. */
const STATS = [
  { key: "act", value: 88, tier: "great" },
  { key: "imp", value: 78, tier: "good" },
  { key: "com", value: 70, tier: "good" },
  { key: "rep", value: 70, tier: "good" },
  { key: "con", value: 82, tier: "great" },
  { key: "exp", value: 85, tier: "great" }
] as const

const STAT_LABELS = {
  act: m.gitscout_act,
  imp: m.gitscout_imp,
  com: m.gitscout_com,
  rep: m.gitscout_rep,
  con: m.gitscout_con,
  exp: m.gitscout_exp
}

function TurkishFlag() {
  return (
    <svg viewBox="0 0 513 342" aria-hidden className="absolute top-full left-0 mt-2 h-5 rounded-xs">
      <path className="fill-[var(--gs-flag)]" d="M0 0h513v342H0z" />
      <path
        className="fill-white"
        d="M259.7 118.6c-13.1-9.5-29-14.6-45.3-14.5-40.8 0-73.8 30.8-73.8 68.9s33.1 68.9 73.8 68.9c17.1 0 32.9-5.4 45.3-14.5-30 38.6-85.7 45.6-124.3 15.5s-45.6-85.7-15.5-124.3 85.7-45.6 124.3-15.5c5.8 4.5 11 9.8 15.5 15.5zm39.9 65.8-18.1 21.9 1.2-28.4-26.4-10.4 27.3-7.6 1.8-28.3 15.6 23.7 27.5-7.1-17.5 22 15.3 23.9-26.7-9.7z"
      />
    </svg>
  )
}

/** A Gitscout card as HTML. The designs share its parts; each passes its own lines. */
export function GitscoutCardFace({
  locale,
  variant,
  priority = false,
  chip,
  decorations,
  identity,
  footer
}: GitscoutCardFaceProps) {
  return (
    <div
      className="gs-card relative flex h-120 w-80 shrink-0 flex-col overflow-hidden rounded-[28px] p-2 font-mono"
      data-variant={variant}
    >
      <div className="gs-card-inner relative flex min-h-0 flex-1 flex-col rounded-[20px] px-5 pt-5 pb-4">
        <div aria-hidden className="gs-card-texture absolute inset-0 rounded-[20px]" />
        {decorations}

        <div className="relative flex items-start justify-between">
          <div className="relative flex flex-col">
            <span className="gs-card-accent text-6xl leading-none font-bold tracking-tighter tabular-nums">
              80
            </span>
            <span lang="en" className="mt-1.5 text-xs font-semibold tracking-widest uppercase">
              Frontend
            </span>
            <TurkishFlag />
          </div>
          {chip === null ? null : (
            <span className="gs-card-chip inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase">
              {chip ?? m.gitscout_gold({}, { locale })}
            </span>
          )}
        </div>

        <div className="relative mt-3 flex h-38.5 shrink-0 justify-center">
          <img
            src={AVATAR}
            alt=""
            width={154}
            height={154}
            loading={priority ? "eager" : "lazy"}
            className="gs-card-portrait aspect-square h-full w-auto rounded-full object-cover"
          />
        </div>

        <div className="relative mt-4 flex flex-col items-center text-center">{identity}</div>

        <div aria-hidden className="gs-card-rule relative mt-4 w-full border-t" />

        <dl className="relative mt-3 grid grid-cols-6 gap-1">
          {STATS.map(({ key, value, tier }) => (
            <div key={key} className="flex flex-col items-center gap-0.5 py-1">
              <dt className="gs-card-muted text-[10px] font-semibold tracking-wider">
                {STAT_LABELS[key]({}, { locale })}
              </dt>
              <dd
                data-tier={variant === "old" ? tier : undefined}
                className="text-xl leading-none font-bold tabular-nums"
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="relative mt-auto flex items-center justify-between gap-3 pt-3 text-[11px]">
          {footer}
        </div>

        {variant === "new" ? (
          <div
            aria-hidden
            className="gs-card-glare pointer-events-none absolute inset-0 rounded-[20px]"
          />
        ) : null}
      </div>
    </div>
  )
}
