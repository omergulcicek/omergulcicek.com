import type { ReactNode } from "react"

type AboutSectionProps = {
  /** The id the section points to with `aria-labelledby`. */
  id: string
  title: string
  children: ReactNode
}

/** One subject of the about page. */
export function AboutSection({ id, title, children }: AboutSectionProps) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="font-medium text-balance">
        {title}
      </h2>
      {children}
    </section>
  )
}
