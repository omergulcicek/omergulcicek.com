import { createFileRoute } from "@tanstack/react-router"

import { SITE_PAGES } from "@/constants/site-pages.constants"
import { withSiteName } from "@/config/seo.config"

import { buildLlmsFullTxt } from "@/helpers/build-llms-txt"

import { getPostUrl } from "@/features/blog/helpers/post-links"
import { sortPosts } from "@/features/blog/helpers/sort-posts"
import { getPostMarkdown } from "@/features/blog/server/post-markdown.server"
import { readPosts } from "@/features/blog/server/posts"

const getLlmsFullTxt = () =>
  buildLlmsFullTxt(
    withSiteName(SITE_PAGES.blog.label("tr")),
    SITE_PAGES.blog.description("tr"),
    [...sortPosts(readPosts("blog", "tr")), ...sortPosts(readPosts("blog", "en"))].map((post) => ({
      title: post.title,
      url: getPostUrl(post),
      date: post.publishedAt,
      locale: post.locale,
      body: getPostMarkdown(post)
    }))
  )

/** The build never changes a post, so the file is written once for the life of the server; `pnpm dev` shows edits. */
let writtenOnce: string | undefined

function readLlmsFullTxt() {
  if (import.meta.env.DEV) return getLlmsFullTxt()

  writtenOnce ??= getLlmsFullTxt()
  return writtenOnce
}

/** Every blog post as Markdown in one file, for language models. */
export const Route = createFileRoute("/llms-full.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(readLlmsFullTxt(), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600"
          }
        })
    }
  }
})
