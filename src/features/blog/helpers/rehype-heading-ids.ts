import { toSlug } from "@/features/blog/helpers/to-slug"
import type { PostHeading } from "@/features/blog/schemas/post.schema"

/** The parts of a node this plugin reads; the full types are not a direct dependency. */
type Node = {
  type: string
  tagName?: string
  value?: string
  properties?: Record<string, unknown>
  children?: Node[]
}

const LEVELS: Partial<Record<string, PostHeading["level"]>> = { h2: 2, h3: 3 }

const getText = (node: Node): string =>
  node.type === "text" ? (node.value ?? "") : (node.children ?? []).map(getText).join("")

/**
 * Gives every h2 and h3 an id made from its text ("Neden Zustand?" → "neden-zustand") and adds it
 * to `headings`, for the outline. A repeated title gets "-2", "-3".
 */
export function rehypeHeadingIds(headings: PostHeading[]) {
  return () => (tree: Node) => {
    const used = new Map<string, number>()

    function visit(node: Node) {
      const level = node.type === "element" ? LEVELS[node.tagName ?? ""] : undefined
      if (!level) {
        node.children?.forEach(visit)
        return
      }

      const text = getText(node).trim()
      const base = toSlug(text) || "section"
      const count = (used.get(base) ?? 0) + 1
      used.set(base, count)

      // The footnotes' heading comes with an id that the footnote links point to.
      const existing = node.properties?.id
      const id = typeof existing === "string" ? existing : count === 1 ? base : `${base}-${count}`

      node.properties = { ...node.properties, id }
      headings.push({ id, text, level })
    }

    visit(tree)
  }
}
