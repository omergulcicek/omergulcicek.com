import { toSlug } from "@/helpers/to-slug"

/** The few hast shapes this plugin touches; the full types are not a direct dependency. */
type HastNode = {
  type: string
  tagName?: string
  /** An MDX JSX element's component name and attributes, such as `<Icon name="…" />`. */
  name?: string
  attributes?: { type: string; name?: string; value?: unknown }[]
  value?: string
  properties?: Record<string, unknown>
  children?: HastNode[]
}

export type PostHeading = {
  id: string
  text: string
  level: 2 | 3
  /** The `<Icon name>` before the heading text, shown again in the table of contents. */
  icon?: string
}

const LEVELS: Record<string, PostHeading["level"]> = { h2: 2, h3: 3 }

/** The name of the heading's `<Icon name="…" />`, if it has one. */
function iconOf(node: HastNode): string | undefined {
  for (const child of node.children ?? []) {
    if (child.type === "mdxJsxTextElement" && child.name === "Icon") {
      const value = child.attributes?.find((attribute) => attribute.name === "name")?.value
      if (typeof value === "string") return value
    }
  }
  return undefined
}

function textOf(node: HastNode): string {
  if (node.type === "text") return node.value ?? ""
  return (node.children ?? []).map(textOf).join("")
}

/**
 * Rehype plugin: gives every h2 and h3 an id from its text ("Neden Zustand?" → "neden-zustand")
 * and pushes it to `headings` in page order, for the table of contents. Repeated titles get
 * "-2", "-3", so every id stays unique.
 */
export function rehypeHeadingIds(headings: PostHeading[]) {
  return () => (tree: HastNode) => {
    const used = new Map<string, number>()

    function visit(node: HastNode) {
      const level = node.tagName ? LEVELS[node.tagName] : undefined
      if (node.type === "element" && level) {
        const text = textOf(node).trim()
        // A heading that already has an id keeps it: the footnotes label is the target of
        // every footnote reference's aria-describedby.
        const existing = node.properties?.id
        const base = toSlug(text) || "section"
        const count = (used.get(base) ?? 0) + 1
        used.set(base, count)
        const id = typeof existing === "string" ? existing : count === 1 ? base : `${base}-${count}`

        node.properties = { ...node.properties, id }
        const icon = iconOf(node)
        headings.push(icon ? { id, text, level, icon } : { id, text, level })
        return
      }
      for (const child of node.children ?? []) visit(child)
    }

    visit(tree)
  }
}
