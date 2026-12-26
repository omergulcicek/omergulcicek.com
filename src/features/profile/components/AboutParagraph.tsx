import { Fragment } from "react"

import { Link } from "@tanstack/react-router"
import type { LinkProps } from "@tanstack/react-router"

import { getLangParam } from "@/helpers/localized-url"

import { EmphasizedText } from "@/components/shared/EmphasizedText"

/** A page of this site, or the address of another one. */
type AboutLink = { to: NonNullable<LinkProps["to"]> } | { href: string }

type AboutParagraphProps = {
  /** May hold `*emphasized*` parts and `[link labels]`. */
  message: string
  /** Where the `[link labels]` lead, in their order in the message. */
  links?: readonly AboutLink[]
}

const linkClass =
  "rounded-sm underline decoration-muted-foreground/50 underline-offset-4 transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"

export function AboutParagraph({ message, links = [] }: AboutParagraphProps) {
  // Texts and link labels take turns, starting with a text.
  const parts = message.split(/[[\]]/)

  return (
    <p className="max-w-[35rem] text-lg leading-relaxed text-pretty text-muted-foreground">
      {parts.map((part, index) => {
        const link = index % 2 === 1 ? links[(index - 1) / 2] : undefined

        return (
          <Fragment key={part}>
            {link ? <TextLink link={link} label={part} /> : <EmphasizedText message={part} />}
          </Fragment>
        )
      })}
    </p>
  )
}

function TextLink({ link, label }: { link: AboutLink; label: string }) {
  return "to" in link ? (
    <Link to={link.to} params={{ lang: getLangParam() }} className={linkClass}>
      {label}
    </Link>
  ) : (
    <a href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
      {label}
    </a>
  )
}
