/** The parts of a node this plugin touches; the full types are not a direct dependency. */
type Node = {
  type: string
  tagName?: string
  /** The name of an element written as JSX. */
  name?: string | null
  attributes?: { type: string; name?: string; value?: unknown }[]
  value?: string
  properties?: Record<string, unknown>
  children?: Node[]
}

/** MDX only passes elements written in Markdown through its components, so JSX ones are renamed. */
const COMPONENT_NAMES: Partial<Record<string, string>> = {
  iframe: "PostEmbed",
  img: "PostFigure",
  video: "PostVideo"
}

/** An empty `<div style={…} />`, which a post draws a shape with. */
const isStyledShape = (node: Node) =>
  isJsx(node) &&
  node.name === "div" &&
  node.children?.length === 0 &&
  node.attributes?.some(({ name }) => name === "style")

const isBlank = (node: Node) => node.type === "text" && node.value?.trim() === ""
const isJsx = (node: Node) => node.type.startsWith("mdxJsx")
const isElement = (node: Node, name: string) =>
  node.type === "element" ? node.tagName === name : isJsx(node) && node.name === name

function toFigure(image: Node): Node {
  const attributes = isJsx(image)
    ? image.attributes
    : ["src", "alt"].map((name) => ({
        type: "mdxJsxAttribute",
        name,
        value: image.properties?.[name] ?? ""
      }))

  return { type: "mdxJsxFlowElement", name: "PostFigure", attributes, children: [] }
}

/** The image of a paragraph that holds nothing else, the shape of `![alt](src)` on its own line. */
function getLoneImage(node: Node) {
  if (!isElement(node, "p")) return undefined
  const [only, ...others] = node.children?.filter((child) => !isBlank(child)) ?? []

  return only && others.length === 0 && isElement(only, "img") ? only : undefined
}

/**
 * Hands the images, embeds and videos of a post to its components. An image alone in its paragraph
 * becomes a figure; one inside a sentence stays there.
 */
export function rehypePostElements() {
  return function visit(node: Node) {
    node.children = node.children?.map((child) => {
      const image = getLoneImage(child)
      if (image) return toFigure(image)

      if (isStyledShape(child)) {
        return { type: "mdxJsxFlowElement", name: "PostShape", attributes: [], children: [child] }
      }

      const name = isJsx(child) ? COMPONENT_NAMES[child.name ?? ""] : undefined
      if (name) return { ...child, name }

      visit(child)
      return child
    })
  }
}
