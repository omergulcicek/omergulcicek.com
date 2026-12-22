import { createProcessor } from "@mdx-js/mdx"
import remarkGfm from "remark-gfm"

/** The fields the converter reads of a syntax tree. Its own types are not a direct dependency. */
type MdNode = {
  type: string
  name?: string | null
  value?: string
  children?: MdNode[]
  attributes?: { type: string; name?: string; value?: unknown }[]
  position?: { start: { offset?: number }; end: { offset?: number } }
}

/** The same for a JavaScript expression in a prop. */
type JsNode = {
  type: string
  name?: string | { name?: string }
  value?: unknown
  expression?: JsNode
  elements?: (JsNode | null)[]
  properties?: { key?: JsNode; value?: JsNode }[]
  children?: JsNode[]
  openingElement?: { name: { name?: string }; attributes: JsNode[] }
}

type Options = {
  /** Turns the address of a link or an image into one that works outside the site. */
  resolveUrl: (href: string) => string
}

const parser = createProcessor({ remarkPlugins: [remarkGfm] })

/** Syntax that only means something in MDX. Everything else is copied as it is written. */
const MDX_TYPES = new Set([
  "mdxjsEsm",
  "mdxFlowExpression",
  "mdxTextExpression",
  "mdxJsxFlowElement",
  "mdxJsxTextElement"
])

const STRING_LITERAL = /^\s*(["'`])([\s\S]*)\1\s*$/

const startOf = (node: MdNode) => node.position?.start.offset ?? 0
const endOf = (node: MdNode) => node.position?.end.offset ?? 0

const joinBlocks = (blocks: (string | undefined | false)[]) => blocks.filter(Boolean).join("\n\n")

/** Drops the indentation that a component's children have in the source. */
const dedent = (text: string) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()

const toBlockquote = (text: string) =>
  text
    .split("\n")
    .map((line) => (line ? `> ${line}` : ">"))
    .join("\n")

const toText = (value: unknown) =>
  typeof value === "string" || typeof value === "number" ? String(value) : ""

const toRecords = (value: unknown) =>
  Array.isArray(value)
    ? value.filter((item): item is Record<string, unknown> => !!item && typeof item === "object")
    : []

function toTable(headers: unknown, rows: unknown) {
  if (!Array.isArray(rows)) return ""
  const toRow = (cells: unknown) =>
    `| ${(Array.isArray(cells) ? cells : []).map((cell) => toText(cell).replaceAll("|", "\\|")).join(" | ")} |`
  const columns = Array.isArray(headers) ? headers.length : 0

  return [toRow(headers), `| ${Array(columns).fill("---").join(" | ")} |`, ...rows.map(toRow)].join(
    "\n"
  )
}

/** The value of a prop that is written out: texts, numbers, lists, objects and small bits of JSX. */
function readValue(node: JsNode | null | undefined, options: Options): unknown {
  switch (node?.type) {
    case "Literal":
      return node.value
    case "JSXText":
      return toText(node.value).replace(/\s+/g, " ")
    case "JSXExpressionContainer":
      return readValue(node.expression, options)
    case "ArrayExpression":
      return node.elements?.map((element) => readValue(element, options))
    case "ObjectExpression":
      return Object.fromEntries(
        (node.properties ?? []).map(({ key, value }) => [
          toText(key?.name ?? key?.value),
          readValue(value, options)
        ])
      )
    case "JSXFragment":
    case "JSXElement": {
      const text = (node.children ?? []).map((child) => toText(readValue(child, options))).join("")
      const attributes = node.openingElement?.attributes ?? []
      const href = attributes.find(
        ({ name }) => typeof name === "object" && name.name === "href"
      )?.value
      return formatInline(
        node.openingElement?.name.name,
        text,
        toText(readValue(href as JsNode | undefined, options)),
        options
      )
    }
    default:
      return undefined
  }
}

function formatInline(name: string | undefined, text: string, href: string, options: Options) {
  if (!text) return ""
  if (name === "a") return href ? `[${text}](${options.resolveUrl(href)})` : text
  if (name === "strong" || name === "b") return `**${text}**`
  if (name === "em" || name === "i") return `*${text}*`
  if (name === "code") return `\`${text}\``
  return text
}

function readProp(node: MdNode, name: string, options: Options): unknown {
  const value = node.attributes?.find((attribute) => attribute.name === name)?.value
  if (!value || typeof value !== "object") return value

  const { data } = value as { data?: { estree?: { body?: JsNode[] } } }
  return readValue(data?.estree?.body?.[0]?.expression, options)
}

/** Root-relative links and images outside code fences. */
function resolveMarkdownUrls(markdown: string, { resolveUrl }: Options) {
  let isInFence = false

  return markdown
    .split("\n")
    .map((line) => {
      const isFence = /^\s*(?:```|~~~)/.test(line)
      if (isFence) isInFence = !isInFence
      if (isFence || isInFence) return line

      return line.replace(/\]\((\/[^)\s]*)/g, (_, href: string) => `](${resolveUrl(href)}`)
    })
    .join("\n")
}

/**
 * A post's MDX as plain Markdown, for agents and readers that want the text without the page. The
 * data of tables, charts and lists is written out. Demos have no text, so they are left out.
 */
export function convertMdxToMarkdown(source: string, options: Options) {
  function collectMdxNodes(node: MdNode): MdNode[] {
    return (node.children ?? []).flatMap((child) =>
      MDX_TYPES.has(child.type) ? [child] : collectMdxNodes(child)
    )
  }

  function renderChildren(node: MdNode) {
    const first = node.children?.[0]
    const last = node.children?.at(-1)
    if (!first || !last) return ""

    let output = ""
    let cursor = startOf(first)
    for (const child of collectMdxNodes(node)) {
      output += source.slice(cursor, startOf(child)) + renderMdxNode(child)
      cursor = endOf(child)
    }
    return output + source.slice(cursor, endOf(last))
  }

  function renderElement(node: MdNode) {
    const children = dedent(renderChildren(node))
    const text = (name: string) => toText(readProp(node, name, options))
    const records = (name: string) => toRecords(readProp(node, name, options))
    const title = text("title") && `**${text("title")}**`

    switch (node.name) {
      case "br":
        return "\n"
      case "img":
        return text("src") && `![${text("alt")}](${options.resolveUrl(text("src"))})`
      // The heading beside it says it all.
      case "Icon":
        return ""
      case "BlogNotice":
        return toBlockquote(joinBlocks([title, children]))
      case "MdxTable":
        return toTable(readProp(node, "headers", options), readProp(node, "rows", options))
      case "ImagesCarousel":
        return records("images")
          .map(({ src, alt }) => `![${toText(alt)}](${options.resolveUrl(toText(src))})`)
          .join("\n")
      case "LinksReview":
        return joinBlocks([
          title,
          records("links")
            .map(({ href, label }) => `- [${toText(label)}](${options.resolveUrl(toText(href))})`)
            .join("\n")
        ])
      case "BarChart":
      case "ChartAreaLinear":
        return joinBlocks([
          title,
          text("description"),
          records("data")
            .map(
              ({ label, year, display, value, count }) =>
                `- ${toText(label ?? year)}: ${toText(display ?? value ?? count)}`
            )
            .join("\n")
        ])
      case "TierList":
        return joinBlocks([
          title,
          text("description"),
          records("tiers")
            .map(({ tier, items }) => {
              const names = toRecords(items).map(({ name, display }) =>
                display ? `${toText(name)} (${toText(display)})` : toText(name)
              )
              return `- ${toText(tier)}: ${names.join(", ")}`
            })
            .join("\n")
        ])
      case "BookInfo":
      case "MediaInfo":
        return [title, text("author") || text("director"), text("year")].filter(Boolean).join(", ")
      case "ChatGroup":
        return joinBlocks([text("name") && `**${text("name")}**`, children])
      case "ChatMessage":
        return text("from") ? `**${text("from")}:** ${children}` : children
      case "ChatSystem":
        return `*${children}*`
      default:
        return formatInline(node.name ?? undefined, children, text("href"), options)
    }
  }

  function renderMdxNode(node: MdNode): string {
    if (node.type.startsWith("mdxJsx")) return renderElement(node)
    // `{" "}` is text; any other expression is code.
    return node.type === "mdxjsEsm" ? "" : (STRING_LITERAL.exec(node.value ?? "")?.[2] ?? "")
  }

  return resolveMarkdownUrls(renderChildren(parser.parse(source)), options)
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}
