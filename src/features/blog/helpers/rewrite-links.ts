/** Undoes the escaping React applies to an attribute. */
const unescapeAttribute = (value: string) =>
  value
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'")
    .replaceAll("&amp;", "&")

const escapeAttribute = (value: string) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;")

/**
 * Passes every link of the HTML React rendered through `resolve`, and opens links to other sites
 * in a new tab. Works on the finished HTML because a post can hold links in Markdown, in JSX and
 * inside the props of a component, and only here do they all look the same. React escapes `<` and
 * `>` everywhere else, so nothing but a real tag matches.
 */
export function rewriteLinks(html: string, resolve: (href: string) => string) {
  return html.replace(/<a\b([^>]*)>/g, (tag, attributes: string) => {
    const href = /\shref="([^"]*)"/.exec(attributes)?.[1]
    if (href === undefined) return tag

    const target = resolve(unescapeAttribute(href))
    const rest = attributes.replace(/\s(?:href|target|rel)="[^"]*"/g, "")
    const external = /^https?:/.test(target) ? ' target="_blank" rel="noreferrer"' : ""

    return `<a href="${escapeAttribute(target)}"${external}${rest}>`
  })
}
