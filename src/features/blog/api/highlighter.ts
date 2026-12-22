import { createCssVariablesTheme, createHighlighterCore } from "shiki/core"
import type { ShikiTransformer } from "shiki/core"
import { createJavaScriptRegexEngine } from "shiki/engine/javascript"

export const CODE_THEME = "site"

/** The languages the posts use, each loaded with its aliases. Others show without colors. */
const LANGUAGES = [
  import("shiki/langs/bash.mjs"),
  import("shiki/langs/css.mjs"),
  import("shiki/langs/html.mjs"),
  import("shiki/langs/javascript.mjs"),
  import("shiki/langs/json.mjs"),
  import("shiki/langs/markdown.mjs"),
  import("shiki/langs/tsx.mjs"),
  import("shiki/langs/typescript.mjs")
]

let highlighter: ReturnType<typeof createHighlighterCore> | undefined

/** One highlighter for the life of the server. Its colors are the `--code-*` variables of the page. */
export function getHighlighter() {
  highlighter ??= createHighlighterCore({
    themes: [createCssVariablesTheme({ name: CODE_THEME, variablePrefix: "--code-" })],
    langs: LANGUAGES,
    engine: createJavaScriptRegexEngine()
  })

  return highlighter
}

/** Passes the fence's language, `title="…"` and line count on to CodeBlock. */
export const codeBlockMeta: ShikiTransformer = {
  name: "code-block-meta",
  pre(node) {
    const title = /title="([^"]+)"/.exec(this.options.meta?.__raw ?? "")?.[1]
    node.properties["data-language"] = this.options.lang
    node.properties["data-lines"] = this.lines.length
    if (title) node.properties["data-title"] = title
  }
}
