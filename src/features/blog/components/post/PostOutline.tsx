import { useActiveHeading } from "@/features/blog/hooks/use-active-heading"
import type { PostDetail, PostHeading } from "@/features/blog/schemas/post.schema"
import * as m from "@/paraglide/messages.js"

type PostOutlineProps = Pick<PostDetail, "headings" | "locale">

/** Past this many headings only the main ones are listed, so the outline stays a glance long. */
const MAX_HEADINGS = 14

/** The browser takes this address to the top of the page, as no element has it as its id. */
const PAGE_TOP = "#top"

/** The first entry leads to the top of the page, so the title and the intro come into view too. */
const getHref = (id: string, index: number) => (index === 0 ? PAGE_TOP : `#${id}`)

/** The headings to list. A post that only uses h3 lists them as its main ones. */
function pickHeadings(headings: readonly PostHeading[]) {
  const main = headings.filter(({ level }) => level === 2)
  if (main.length <= 1) return headings.map((heading) => ({ ...heading, level: 2 }))

  return headings.length > MAX_HEADINGS ? main : headings
}

const linkClass =
  "rounded-sm text-balance outline-none transition-colors duration-150 ease-out focus-visible:ring-[3px] focus-visible:ring-ring/50"

/** The headings beside the text on a wide screen, with a line that follows the reader. */
export function PostOutline({ headings, locale }: PostOutlineProps) {
  const items = pickHeadings(headings)
  const activeId = useActiveHeading(items.map(({ id }) => id))

  return (
    <aside className="absolute inset-y-0 left-full ml-12 hidden w-48 min-[75rem]:block min-[90rem]:w-60">
      <nav
        aria-label={m.post_outline()}
        className="post-outline sticky top-24 max-h-[calc(100svh-8rem)] [scrollbar-width:none] overflow-y-auto"
      >
        <ol lang={locale} className="border-l text-[0.8125rem] leading-snug">
          {items.map(({ id, text, level }, index) => (
            <li key={id} className={level === 3 ? "pl-7" : "pl-4"}>
              <a
                href={getHref(id, index)}
                aria-current={id === activeId ? "location" : undefined}
                className={`${linkClass} block py-1.5 text-muted-foreground hover:text-foreground aria-[current]:text-foreground`}
              >
                {text}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  )
}

/** The same headings above the text on a screen with no room beside it, closed until asked for. */
export function PostOutlineMenu({ headings, locale }: PostOutlineProps) {
  return (
    <details className="group/outline text-sm min-[75rem]:hidden">
      <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-sm py-1 text-muted-foreground transition-colors duration-150 ease-out outline-none group-open/outline:text-foreground hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
        {/* Three lines of an outline; the lower ones move in line when it opens. */}
        <span aria-hidden className="flex w-3.5 flex-col gap-[3px]">
          <span className="h-px bg-current" />
          <span className="ml-1 h-px bg-current transition-[margin] duration-150 ease-out group-open/outline:ml-0 motion-reduce:transition-none" />
          <span className="ml-1 h-px bg-current transition-[margin] duration-150 ease-out group-open/outline:ml-0 motion-reduce:transition-none" />
        </span>
        {m.post_outline()}
      </summary>
      <ol lang={locale} className="mt-2 mb-1 border-l">
        {pickHeadings(headings).map(({ id, text, level }, index) => (
          <li key={id} className={level === 3 ? "pl-7" : "pl-4"}>
            <a
              href={getHref(id, index)}
              className={`${linkClass} block py-1.5 text-muted-foreground hover:text-foreground`}
            >
              {text}
            </a>
          </li>
        ))}
      </ol>
    </details>
  )
}
