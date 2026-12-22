import type { ComponentProps, ReactNode } from "react"

/**
 * A table of a post, written in Markdown or with `<MdxTable>`. On a narrow screen it scrolls in its
 * own box, which takes keyboard focus so the arrow keys can scroll it.
 */
export function PostTable({ children, ...props }: ComponentProps<"table">) {
  return (
    <div
      tabIndex={0}
      className="post-table not-prose post-links scroll-fade-x overflow-x-auto rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <table {...props}>{children}</table>
    </div>
  )
}

type MdxTableProps = {
  headers: readonly ReactNode[]
  rows: readonly (readonly ReactNode[])[]
}

/** `<MdxTable>`: a table whose cells can hold elements. */
export function MdxTable({ headers, rows }: MdxTableProps) {
  // Neither headers nor cells have an id, and a post's table never changes its order.
  return (
    <PostTable>
      <thead>
        <tr>
          {headers.map((header, index) => (
            <th key={index}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((cell, index) => (
              <td key={index}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </PostTable>
  )
}

/** `<EqualColumns>`: gives the columns of the Markdown table inside it the same width. */
export function EqualColumns({ children }: { children: ReactNode }) {
  return <div className="[&_table]:table-fixed">{children}</div>
}
