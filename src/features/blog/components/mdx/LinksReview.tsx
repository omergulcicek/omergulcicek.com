import { ChevronDownIcon } from "lucide-react"

type LinksReviewProps = {
  title: string
  links: readonly { href: string; label: string }[]
}

/** `<LinksReview>`: a long list of links, closed until asked for. */
export function LinksReview({ title, links }: LinksReviewProps) {
  return (
    <details className="group/links not-prose border-y text-sm">
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-sm py-3 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
        <span className="text-balance">{title}</span>
        <span className="ml-auto font-mono text-mono-sm text-muted-foreground tabular-nums">
          {links.length}
        </span>
        <ChevronDownIcon
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-out group-open/links:-scale-y-100 motion-reduce:transition-none"
        />
      </summary>
      <ol className="flex flex-col pb-3">
        {links.map(({ href, label }, index) => (
          <li key={href} className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-baseline gap-x-2">
            <span aria-hidden className="font-mono text-xs text-muted-foreground tabular-nums">
              {index + 1}
            </span>
            <a
              href={href}
              className="rounded-sm py-1.5 text-balance text-foreground/80 transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {label}
            </a>
          </li>
        ))}
      </ol>
    </details>
  )
}
