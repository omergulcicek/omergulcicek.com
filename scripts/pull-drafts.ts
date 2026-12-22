// Copies the posts that are not published yet from Supabase to `content-drafts/`, which git ignores.
// Only `pnpm dev` lists them. Every run writes the folder again, so do not edit the files by hand.
import { mkdir, rm, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"

const FOLDER = "content-drafts"
const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY: key } = process.env
// Row level security hides the drafts from the public key.
if (!SUPABASE_URL || !key) {
  throw new Error("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set")
}

const response = await fetch(`${SUPABASE_URL}/rest/v1/blog_posts?published=eq.false&select=*`, {
  headers: { apikey: key, Authorization: `Bearer ${key}` }
})
if (!response.ok) throw new Error(`Supabase answered ${response.status}`)
const drafts = (await response.json()) as ({
  slug: string
  category: "personal" | "technical"
  locale: string
  content: string
} & Record<string, unknown>)[]

const FIELDS = [
  "title",
  "description",
  "tags",
  "published_at",
  "updated_at",
  "featured_rank",
  "series",
  "series_order",
  "translation_slug"
]

await rm(FOLDER, { recursive: true, force: true })
for (const draft of drafts) {
  const category = draft.category === "personal" ? "notes" : "blog"
  const file = join(FOLDER, category, draft.locale, `${draft.slug.replace(/^\//, "")}.mdx`)
  const frontmatter = FIELDS.map((field) => `${field}: ${JSON.stringify(draft[field] ?? null)}`)

  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, `---\n${frontmatter.join("\n")}\n---\n\n${draft.content.trim()}\n`)
  process.stdout.write(`${file}\n`)
}
process.stdout.write(`${drafts.length} drafts\n`)
