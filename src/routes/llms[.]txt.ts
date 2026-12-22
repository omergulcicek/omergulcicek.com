import { createFileRoute } from "@tanstack/react-router"

import { FEED_PATHS } from "@/constants/site-files.constants"
import { SITE_PAGES } from "@/constants/site-pages.constants"
import { siteConfig } from "@/config/site.config"

import { buildLlmsTxt } from "@/helpers/build-llms-txt"
import { localizedUrl } from "@/helpers/localized-url"

import { getPostUrl } from "@/features/blog/helpers/post-links"
import { sortPosts } from "@/features/blog/helpers/sort-posts"
import { readPosts } from "@/features/blog/server/posts"
import type { PostRecord } from "@/features/blog/server/posts"
import { ALL_PROJECTS } from "@/features/projects/constants/projects.constants"

const toLinks = (posts: readonly PostRecord[]) =>
  sortPosts(posts).map((post) => ({
    title: post.title,
    url: getPostUrl(post),
    description: post.description,
    date: post.publishedAt
  }))

function getLlmsTxt() {
  const { url, email, links } = siteConfig

  return buildLlmsTxt({
    title: SITE_PAGES.home.title("tr"),
    summary: SITE_PAGES.home.description("tr"),
    notes: [
      "Language: Turkish. The same pages are in English under /en; posts in English have their own section below.",
      "Add .md to the address of any post to read it as Markdown.",
      `Every blog post in one file: ${url}/llms-full.txt`,
      `Contact: ${email} · [GitHub](${links.github}) · [LinkedIn](${links.linkedin}) · [X](${links.x})`
    ],
    sections: [
      {
        title: "Pages",
        links: Object.values(SITE_PAGES).map((page) => ({
          title: page.label("tr"),
          url: localizedUrl(page.path, "tr"),
          description: page.description("tr")
        }))
      },
      { title: "Blog (Turkish)", links: toLinks(readPosts("blog", "tr")) },
      { title: "Blog (English)", links: toLinks(readPosts("blog", "en")) },
      {
        title: "Projects",
        links: ALL_PROJECTS.map((project) => ({
          title: project.title(),
          url: project.href,
          description: project.description()
        }))
      },
      {
        title: "Optional",
        links: [
          ...toLinks(readPosts("notes", "tr")),
          {
            title: "RSS: Blog",
            url: localizedUrl(FEED_PATHS.blog, "tr"),
            description: "Posts in Turkish"
          },
          {
            title: "RSS: Blog (English)",
            url: localizedUrl(FEED_PATHS.blog, "en"),
            description: "Posts in English"
          },
          {
            title: "RSS: Notlar",
            url: localizedUrl(FEED_PATHS.notes, "tr"),
            description: "Personal notes in Turkish"
          }
        ]
      }
    ]
  })
}

/** An index of the site for language models. One file covers both languages. */
export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(getLlmsTxt(), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600"
          }
        })
    }
  }
})
