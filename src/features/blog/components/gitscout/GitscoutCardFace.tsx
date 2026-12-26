import type { ReactNode } from "react"

import avatar from "@/assets/gitscout-avatar.webp"

import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

type GitscoutCardFaceProps = {
  locale: Locale
  variant: "old" | "new" | "new-year"
  /** The label in the corner. */
  chip?: ReactNode
  /** The lines under the photo. */
  identity: ReactNode
  /** The line at the bottom. */
  footer: ReactNode
  /** Drawn behind the texts. */
  decorations?: ReactNode
}

/** The old card colored each number by its tier. */
const STATS = [
  { getLabel: m.gitscout_stat_activity, value: 88, tier: "great" },
  { getLabel: m.gitscout_stat_impact, value: 78, tier: "good" },
  { getLabel: m.gitscout_stat_community, value: 70, tier: "good" },
  { getLabel: m.gitscout_stat_reputation, value: 70, tier: "good" },
  { getLabel: m.gitscout_stat_consistency, value: 82, tier: "great" },
  { getLabel: m.gitscout_stat_experience, value: 85, tier: "great" }
]

function TurkishFlag() {
  return (
    <svg viewBox="0 0 513 342" aria-hidden className="mt-2 h-5 self-start rounded-xs">
      <path className="fill-(--gs-flag)" d="M0 0h513v342H0z" />
      <path
        className="fill-white"
        d="M259.7 118.6c-13.1-9.5-29-14.6-45.3-14.5-40.8 0-73.8 30.8-73.8 68.9s33.1 68.9 73.8 68.9c17.1 0 32.9-5.4 45.3-14.5-30 38.6-85.7 45.6-124.3 15.5s-45.6-85.7-15.5-124.3 85.7-45.6 124.3-15.5c5.8 4.5 11 9.8 15.5 15.5zm39.9 65.8-18.1 21.9 1.2-28.4-26.4-10.4 27.3-7.6 1.8-28.3 15.6 23.7 27.5-7.1-17.5 22 15.3 23.9-26.7-9.7z"
      />
    </svg>
  )
}

/** The author's Gitscout card as HTML. The three designs share this frame and differ in its lines. */
export function GitscoutCardFace({
  locale,
  variant,
  chip,
  identity,
  footer,
  decorations
}: GitscoutCardFaceProps) {
  return (
    <div
      data-variant={variant}
      className="gs-card relative flex h-120 w-80 shrink-0 flex-col overflow-hidden rounded-[28px] p-2 font-mono"
    >
      <div className="gs-card-inner relative flex min-h-0 flex-1 flex-col rounded-[20px] px-5 pt-5 pb-4">
        <div aria-hidden className="gs-card-texture absolute inset-0 rounded-[20px]" />
        {decorations}

        <div className="relative flex h-21 items-start justify-between">
          <div className="flex flex-col">
            <span className="gs-card-accent text-6xl leading-none font-bold tracking-tighter tabular-nums">
              80
            </span>
            <span lang="en" className="mt-1.5 text-xs font-semibold tracking-widest uppercase">
              Frontend
            </span>
            <TurkishFlag />
          </div>
          {chip ? (
            <span className="gs-card-chip inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase">
              {chip}
            </span>
          ) : null}
        </div>

        <img
          src={avatar}
          alt=""
          width={154}
          height={154}
          loading="lazy"
          className="gs-card-portrait relative mt-3 size-38.5 shrink-0 self-center rounded-full object-cover"
        />

        <div className="relative mt-4 flex flex-col items-center text-center">{identity}</div>

        <dl className="gs-card-rule relative mt-4 grid grid-cols-6 gap-1 border-t pt-3">
          {STATS.map(({ getLabel, value, tier }, index) => (
            <div key={index} className="flex flex-col items-center gap-0.5 py-1">
              <dt className="gs-card-muted text-[10px] font-semibold tracking-wider">
                {getLabel({}, { locale })}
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
