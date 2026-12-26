/**
 * Reads the block between the `---` lines at the top of a post. Every value is written as JSON,
 * which is also valid YAML, so no YAML parser is needed.
 */
export function parseFrontmatter(source: string): Record<string, unknown> {
  const block = /^---\n([\s\S]*?)\n---\n/.exec(source)?.[1]
  if (block === undefined) throw new Error("The post has no frontmatter")

  return Object.fromEntries(
    block.split("\n").map((line) => {
      const colon = line.indexOf(":")
      return [line.slice(0, colon), JSON.parse(line.slice(colon + 1))]
    })
  )
}
