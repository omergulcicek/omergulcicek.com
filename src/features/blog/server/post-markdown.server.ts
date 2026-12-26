import { siteConfig } from "@/config/site.config"

import { POST_PROJECTS } from "@/features/blog/constants/post-projects.constants"
import { getPostUrl } from "@/features/blog/helpers/post-links"
import { resolvePostLink } from "@/features/blog/helpers/resolve-post-link"
import { resolvePostSlug } from "@/features/blog/helpers/resolve-post-slug"
import type { PostCategory } from "@/features/blog/schemas/post.schema"
import { convertMdxToMarkdown } from "@/features/blog/server/mdx-to-markdown.server"
import { readPostBody, readPosts } from "@/features/blog/server/posts"
import type { PostRecord } from "@/features/blog/server/posts"
import { locales } from "@/paraglide/runtime.js"

/** The published posts of a category in every language they are written in. Never a draft. */
function readPublishedPosts(category: PostCategory) {
  return category === "notes"
    ? readPosts("notes", "tr")
    : locales.flatMap((locale) => readPosts("blog", locale))
}

function findPublishedPost(slug: string) {
  return [...readPublishedPosts("blog"), ...readPublishedPosts("notes")].find(
    (post) => post.slug === slug
  )
}

/** A post's text as Markdown, with addresses that work outside the site. */
export function getPostMarkdown(post: PostRecord) {
  const text = convertMdxToMarkdown(readPostBody(post), {
    resolveUrl: (href) =>
      new URL(resolvePostLink(href, post.locale, findPublishedPost), siteConfig.url).href
  })
  if (!post.project) return text

  // The page shows these on a card.
  const { name, site, github } = POST_PROJECTS[post.project]
  const links = [site?.[post.locale], github].filter((href) => href !== undefined)
  return `${text.trimEnd()}\n\n**${name({}, { locale: post.locale })}:** ${links.join(" · ")}\n`
}

const notFoundResponse = () =>
  new Response("Not found", { status: 404, headers: { "X-Robots-Tag": "noindex" } })

/**
 * A post as plain Markdown, at the address of its page with `.md` at the end. Search engines are
 * pointed at the page.
 */
export function postMarkdownResponse(category: PostCategory, slug: string) {
  const address = resolvePostSlug(slug)
  if (address.kind === "not-found") return notFoundResponse()

  const post = readPublishedPosts(category).find(
    (item) => item.slug === (address.kind === "moved" ? address.slug : slug)
  )
  if (!post) return notFoundResponse()

  const url = getPostUrl(post)
  if (address.kind === "moved") {
    return new Response(null, { status: 301, headers: { Location: `${url}.md` } })
  }

  const text = [`# ${post.title}`, `> ${post.description}`, `Source: ${url}`, getPostMarkdown(post)]

  return new Response(`${text.join("\n\n")}\n`, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "X-Robots-Tag": "noindex",
      Link: `<${url}>; rel="canonical"`
    }
  })
}
