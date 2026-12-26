import { Link } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"

import { getLangParam } from "@/helpers/localized-url"

/** A page of this site. The link keeps the current locale. */
type SectionLink = { to: "/{-$lang}/projects" | "/{-$lang}/blog"; label: string }

type SectionHeaderProps = {
  /** The id the section points to with `aria-labelledby`. */
  id: string
  title: string
  link?: SectionLink
}

/** A section's title, with an optional "see all" link at its right. */
export function SectionHeader({ id, title, link }: SectionHeaderProps) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 id={id} className="font-medium">
        {title}
      </h2>
      {link && <SeeAllLink link={link} />}
    </div>
  )
}

function SeeAllLink({ link }: { link: SectionLink }) {
  return (
    <Link
      to={link.to}
      params={{ lang: getLangParam() }}
      className="group flex shrink-0 items-center gap-1 rounded-sm py-0.5 text-sm text-muted-foreground transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      {link.label}
      <ArrowRightIcon
        aria-hidden
        className="size-3.5 transition-[translate] duration-200 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
      />
    </Link>
  )
}
