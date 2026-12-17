import type { ReactNode } from "react"

/**
 * `<EqualColumns>`: wraps a Markdown table so every column gets the same width. A Markdown
 * table cannot set widths itself, and classes written in a post are not compiled by Tailwind.
 */
export function MdxEqualColumns({ children }: { children: ReactNode }) {
  return <div className="[&_table]:w-full [&_table]:table-fixed">{children}</div>
}
