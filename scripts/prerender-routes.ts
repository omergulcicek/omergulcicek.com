import { readdirSync } from "node:fs"
import { join } from "node:path"

const PAGES_FOLDER = "src/routes/{-$lang}"
const LANGUAGE_PREFIXES = ["", "/en"]

const FILES = [
  "/sitemap.xml",
  "/robots.txt",
  "/site.webmanifest",
  "/llms.txt",
  "/llms-full.txt",
  "/feed.xml",
  "/en/feed.xml",
  "/notes/feed.xml"
]

/** The names of the files in a folder that end with `extension`, without it. */
const readNames = (root: string, folder: string, extension: string) =>
  readdirSync(join(root, folder))
    .filter((file) => file.endsWith(extension))
    .map((file) => file.slice(0, -extension.length))

/** The addresses of the pages in both languages, without the posts. New pages join by themselves. */
export function getPagePaths(root: string) {
  const pages = readNames(root, PAGES_FOLDER, ".tsx")
    .filter((name) => !name.includes("$"))
    // `privacy_.pelerin.tsx` is the page at `/privacy/pelerin`.
    .map((name) => (name === "index" ? "" : `/${name.replace("_.", "/")}`))

  return LANGUAGE_PREFIXES.flatMap((prefix) => pages.map((page) => `${prefix}${page}` || "/"))
}

/**
 * Every address the build writes as a file: the pages in both languages, the published posts and
 * the files for search engines and readers. New pages and posts join by themselves.
 *
 * The Markdown versions of posts are left out, because a static file would lose their `noindex`
 * and canonical headers.
 */
export function getPrerenderRoutes(root: string) {
  const readPosts = (folder: string, path: string) =>
    readNames(root, `content/${folder}`, ".mdx").map((slug) => `${path}/${slug}`)

  return [
    ...getPagePaths(root),
    ...readPosts("blog/tr", "/blog"),
    ...readPosts("blog/en", "/en/blog"),
    ...readPosts("notes/tr", "/notes"),
    ...FILES
  ]
}
