/** The parts of a node this plugin touches; the full types are not a direct dependency. */
type Node = {
  type: string
  value?: string
  properties?: Record<string, unknown>
  children?: Node[]
}

const isBackref = (node?: Node) => node?.properties?.dataFootnoteBackref !== undefined

/**
 * Leaves one way back per source. Markdown gives a source an arrow for every place that cites it;
 * `usePostContent` points the one that stays to the place the reader came from.
 */
export function rehypeSingleBackref() {
  return function visit(node: Node) {
    const children = node.children ?? []
    const first = children.findIndex(isBackref)
    if (first !== -1) {
      node.children = children.slice(0, first + 1)
      return
    }
    children.forEach(visit)
  }
}
