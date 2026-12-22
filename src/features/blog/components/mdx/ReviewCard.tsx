import type { ReactNode } from "react"

import { cn } from "cn"

import { mdxLinkClass } from "@/features/blog/components/mdx/mdx.styles"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

const MAX_SCORE = 5

type ReviewCardProps = {
  title: string
  href?: string
  /** What the work is, such as "Dizi · 2019". */
  kind?: string
  facts: readonly { label: string; value: ReactNode; href?: string }[]
  /** Out of 5, halves allowed. */
  score?: number
  isFavorite?: boolean
  locale: Locale
}

/** The score as five steps, each filled as far as the score reaches. */
function Score({
  score,
  isFavorite,
  locale
}: {
  score: number
  isFavorite: boolean
  locale: Locale
}) {
  return (
    <div className="flex flex-col gap-2 sm:items-end">
      <p className="flex items-baseline gap-1 font-mono tabular-nums">
        <span className="sr-only">{m.post_my_score({}, { locale })}: </span>
        <span className="text-2xl leading-none tracking-tight">{score.toLocaleString(locale)}</span>
        <span className="text-mono-sm text-muted-foreground">/ {MAX_SCORE}</span>
      </p>
      <span aria-hidden className="flex gap-1">
        {Array.from({ length: MAX_SCORE }, (_, step) => (
          <span key={step} className="h-1 w-5 overflow-hidden rounded-full bg-foreground/10">
            <span
              className="block h-full bg-foreground"
              style={{ width: `${Math.min(1, Math.max(0, score - step)) * 100}%` }}
            />
          </span>
        ))}
      </span>
      <p className="text-xs text-muted-foreground">
        <span aria-hidden>{m.post_my_score({}, { locale })}</span>
        {isFavorite ? (
          <>
            <span aria-hidden> · </span>
            {m.post_favorite({}, { locale })}
          </>
        ) : null}
      </p>
    </div>
  )
}

/** The book, film or series a post is about: what it is on one side, the author's score on the other. */
export function ReviewCard({
  title,
  href,
  kind,
  facts,
  score,
  isFavorite = false,
  locale
}: ReviewCardProps) {
  return (
    <aside className="not-prose flex flex-col gap-5 border-y py-5">
      <div className="flex flex-col justify-between gap-x-8 gap-y-4 sm:flex-row">
        <div className="flex flex-col gap-1">
          <p className="text-lg leading-snug font-medium tracking-tight text-balance">
            {href ? (
              <a href={href} className={cn(mdxLinkClass, "decoration-transparent")}>
                {title}
              </a>
            ) : (
              title
            )}
          </p>
          {kind ? <p className="text-sm text-muted-foreground">{kind}</p> : null}
        </div>
        {score === undefined ? null : (
          <Score score={score} isFavorite={isFavorite} locale={locale} />
        )}
      </div>
      <dl className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
        {facts.map(({ label, value, href: factHref }) => (
          <div key={label} className="flex flex-col">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd>
              {factHref ? (
                <a href={factHref} className={mdxLinkClass}>
                  {value}
                </a>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}
