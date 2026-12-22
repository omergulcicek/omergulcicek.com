type Link = { title: string; url: string; description: string }

/** `date` is an ISO date. */
type DatedLink = Link & { date: string }

type LlmsTxt = {
  title: string
  summary: string
  /** Short facts about the site, one per line. */
  notes: string[]
  sections: { title: string; links: (Link | DatedLink)[] }[]
}

const toDay = (iso: string) => iso.slice(0, 10)

const toLine = (link: Link | DatedLink) =>
  `- [${link.title}](${link.url}): ${link.description}${"date" in link ? ` (${toDay(link.date)})` : ""}`

/** An index of the site for language models, in the form of https://llmstxt.org. */
export function buildLlmsTxt({ title, summary, notes, sections }: LlmsTxt) {
  const blocks = [
    `# ${title}`,
    `> ${summary}`,
    notes.map((note) => `- ${note}`).join("\n"),
    ...sections.map((section) =>
      [`## ${section.title}`, "", ...section.links.map(toLine)].join("\n")
    )
  ]

  return `${blocks.join("\n\n")}\n`
}

type FullPost = { title: string; url: string; date: string; locale: string; body: string }

/** The whole text of the posts in one file. */
export function buildLlmsFullTxt(title: string, summary: string, posts: readonly FullPost[]) {
  const blocks = [
    `# ${title}\n\n> ${summary}`,
    ...posts.map(
      (post) =>
        `# ${post.title}\n\nURL: ${post.url}\nPublished: ${toDay(post.date)}\nLanguage: ${post.locale}\n\n${post.body}`
    )
  ]

  return `${blocks.join("\n\n---\n\n")}\n`
}
