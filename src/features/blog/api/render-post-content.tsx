import { createElement } from "react"

import { evaluate } from "@mdx-js/mdx"
import rehypeShikiFromHighlighter from "@shikijs/rehype/core"
import { renderToStaticMarkup } from "react-dom/server"
import * as runtime from "react/jsx-runtime"
import remarkGfm from "remark-gfm"

import { CODE_THEME, codeBlockMeta, getHighlighter } from "@/features/blog/api/highlighter"
import { getMdxComponents } from "@/features/blog/components/mdx/mdx-components"
import type { GetPostImage } from "@/features/blog/components/mdx/post-image.types"
import { rehypeHeadingIds } from "@/features/blog/helpers/rehype-heading-ids"
import { rehypePostElements } from "@/features/blog/helpers/rehype-post-elements"
import { rehypeSingleBackref } from "@/features/blog/helpers/rehype-single-backref"
import { resolveFragment } from "@/features/blog/helpers/resolve-fragment"
import { resolvePostLink } from "@/features/blog/helpers/resolve-post-link"
import type { PostAddress } from "@/features/blog/helpers/resolve-post-link"
import { rewriteLinks } from "@/features/blog/helpers/rewrite-links"
import type { PostHeading } from "@/features/blog/schemas/post.schema"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

type RenderOptions = {
  locale: Locale
  getImage: GetPostImage
  findPost: (slug: string) => PostAddress | undefined
}

/**
 * Turns the MDX of a post into HTML and lists its headings. Runs on the server only: the browser
 * gets neither the MDX compiler, the code highlighter nor the components that need no script. The
 * labels follow the language of the post. MDX runs as code, so it must never come from a visitor.
 */
export async function renderPostContent(
  mdx: string,
  { locale, getImage, findPost }: RenderOptions
) {
  const headings: PostHeading[] = []
  const { default: Content } = await evaluate(mdx, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    remarkRehypeOptions: {
      // Visible, because the footnotes are the post's list of sources.
      footnoteLabel: m.post_sources({}, { locale }),
      footnoteLabelTagName: "h2",
      footnoteLabelProperties: {},
      footnoteBackLabel: (index: number) => m.post_footnote_back({ number: index + 1 }, { locale })
    },
    rehypePlugins: [
      [
        rehypeShikiFromHighlighter,
        await getHighlighter(),
        {
          theme: CODE_THEME,
          defaultLanguage: "text",
          fallbackLanguage: "text",
          transformers: [codeBlockMeta]
        }
      ],
      rehypeHeadingIds(headings),
      rehypeSingleBackref,
      rehypePostElements
    ]
  })

  const html = renderToStaticMarkup(
    createElement(Content, { components: getMdxComponents(locale, getImage) }),
    // Keeps the ids of the post apart from those of the page around it.
    { identifierPrefix: "post-" }
  )

  return {
    html: rewriteLinks(
      // React puts preload hints for the images first, which would count as the first block.
      html.replace(/^(?:<link\b[^>]*>)+/, ""),
      (href) => resolveFragment(resolvePostLink(href, locale, findPost), headings)
    ),
    headings
  }
}
