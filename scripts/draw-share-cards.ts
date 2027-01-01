import { createHash } from "node:crypto"
import { existsSync, globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"

import { portreSvg } from "portre/svg"

import { withChromePage } from "./headless-chrome.ts"
import type { ChromePage } from "./headless-chrome.ts"
import { getPagePaths } from "./prerender-routes.ts"

const OUTPUT = "public/og"
/** What each card says and what it was drawn from, so only the changed ones are drawn again. */
const RECORD = "scripts/share-cards.json"
const SITE = "omergulcicek.com"

type Card = {
  /** `tr/blog/gitscout`: the locale, then the path. It names the image too. */
  id: string
  /** Empty on the home page, where the name is the title. */
  title: string
  /** With the page's own emphasis. */
  description: string
  /** The drawing of a post. */
  drawing: string
  /** The id of the post's avatar, when it has one in place of a drawing. */
  avatar?: string | null
  /** The address under the texts. A post shows its list's, because its own can be very long. */
  address: string
}

type CardRecord = { title: string; description: string; hash: string }

const readRecord = (): Partial<Record<string, CardRecord>> =>
  existsSync(RECORD) ? (JSON.parse(readFileSync(RECORD, "utf8")) as Record<string, CardRecord>) : {}

const readJobTitle = (locale: string) =>
  (JSON.parse(readFileSync(`src/messages/${locale}.json`, "utf8")) as Record<string, string>)
    .person_job_title ?? ""

/**
 * Reads the cards from the pages themselves: a card repeats the title and the text below it that
 * its page shows, and a post's card what its row in the list shows. Runs in the browser.
 */
const READ_CARDS = String.raw`
  const toPage = async (path) => {
    const response = await fetch(path)
    if (!response.ok) throw new Error(path + " answered " + response.status)
    return new DOMParser().parseFromString(await response.text(), "text/html")
  }
  const toCards = async (path) => {
    const page = await toPage(path)
    const locale = /^\/en(\/|$)/.test(path) ? "en" : "tr"
    const plain = path.replace(/^\/en(?=\/|$)/, "").replace(/^\/$/, "")
    const heading = page.querySelector("main h1")
    if (!heading) throw new Error(path + " has no title")

    const address = path === "/" ? "" : path
    if (plain === "") return [{ id: locale, title: "", description: "", drawing: "", address }]

    // The about page has no text below its title. Its card introduces Ömer as the home page does.
    const intro =
      heading.closest("header")?.querySelector("p") ??
      (await toPage(locale === "en" ? "/en" : "/")).querySelector("main h1 + p")
    if (!intro) throw new Error(path + " has no text for its share card")
    const description = intro.innerHTML
    const cards = [{ id: locale + plain, title: heading.innerHTML, description, drawing: "", address }]

    // Notes are only in Turkish, so their English list links to the same addresses.
    if (plain === "/blog" || path === "/notes") {
      for (const row of page.querySelectorAll("main li > a:has(time)")) {
        const [title, summary] = row.querySelectorAll(":scope > span:not(.post-thumbnail)")
        cards.push({
          id: locale + row.getAttribute("href").replace(/^\/en(?=\/)/, ""),
          title: title.innerHTML,
          description: summary?.innerHTML ?? "",
          drawing: row.querySelector(".post-thumbnail svg")?.outerHTML ?? "",
          avatar: row.querySelector(".post-thumbnail portre-avatar")?.getAttribute("code"),
          address
        })
      }
    }
    return cards
  }
`

/**
 * The drawings of older posts by slug. The pages load them late, so their HTML does not have them
 * and they are drawn here with the site's own modules.
 */
const READ_ARCHIVE_DRAWINGS = `
  // What a React module of the dev server expects to find on the page.
  window.$RefreshReg$ = () => undefined
  window.$RefreshSig$ = () => (type) => type
  const [{ ARCHIVE_THUMBNAILS }, client, dom] = await Promise.all([
    import("/src/features/blog/constants/archive-thumbnails.constants.tsx"),
    import("/@id/react-dom/client"),
    import("/@id/react-dom")
  ])
  const { createRoot } = client.createRoot ? client : client.default
  const { flushSync } = dom.flushSync ? dom : dom.default
  return Object.fromEntries(Object.entries(ARCHIVE_THUMBNAILS).map(([slug, drawing]) => {
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g")
    const root = createRoot(group)
    flushSync(() => root.render(drawing))
    const html = group.innerHTML
    root.unmount()
    return [slug, html]
  }))
`

const STYLE = `
  html, body { overflow: hidden }
  #card { position: fixed; inset: 0; z-index: 9999; width: 1200px; height: 630px;
    background: var(--background); color: var(--muted-foreground); font-size: 36px; line-height: 1.5 }
  #card header { position: absolute; top: 60px; left: 72px; display: flex; align-items: center; gap: 20px }
  #card header img { width: 84px; height: 84px }
  #card .name { color: var(--foreground); font-size: 34px; font-weight: 500; line-height: 1.2;
    letter-spacing: -0.03em; white-space: nowrap }
  #card .job { margin-top: 1px; font-size: 26px; line-height: 1.35 }
  #card.home header { top: 68px; gap: 28px }
  #card.home header img { width: 132px; height: 132px }
  #card.home .name { font-size: 68px; line-height: 1.05; letter-spacing: -0.045em }
  #card.home .job { margin-top: 8px; font-size: 34px }
  #card .drawing { position: absolute; top: 60px; right: 72px; width: 84px; height: 84px; overflow: hidden;
    border-radius: 19px; background: var(--card) }
  #card .drawing svg { display: block; width: 100%; height: 100% }
  #card .drawing::after { content: ""; position: absolute; inset: 0; border-radius: inherit;
    box-shadow: inset 0 0 0 1.5px oklch(1 0 0 / 13%) }
  #card main { position: absolute; top: 206px; left: 72px; width: 1056px; display: flex;
    flex-direction: column; gap: 18px }
  #card h1 { color: var(--foreground); font-weight: 500; line-height: 1.14; letter-spacing: -0.05em;
    text-wrap: balance }
  #card main p { max-width: 940px; text-wrap: balance }
  #card.post main p { max-width: none }
  #card footer { position: absolute; bottom: 60px; left: 72px; font-size: 30px; line-height: 1.25;
    white-space: nowrap }
  #card .forest { position: absolute; right: 72px; bottom: 68px; height: 100px; width: 472px;
    transform: scaleX(-1); mask-image: none }
`

/** Empties the page and gives it the site's styles, without the scripts, and the footer's forest. */
const LOAD_STYLES = `
  const response = await fetch("/blog")
  const page = new DOMParser().parseFromString(await response.text(), "text/html")
  document.documentElement.className = page.documentElement.className
  document.body.className = page.body.className
  document.body.removeAttribute("style")
  document.body.replaceChildren(page.querySelector(".footer-forest"))
  const styles = [...page.querySelectorAll('link[rel="stylesheet"]')]
  await Promise.all(styles.map(({ outerHTML }) => new Promise((resolve, reject) => {
    const link = document.createRange().createContextualFragment(outerHTML).firstChild
    link.onload = resolve
    link.onerror = () => reject(new Error("Could not load " + link.href))
    document.head.append(link)
  })))
`

/** The site's own forest at night, without the moon, growing away from the address. */
const READ_FOREST = `
  const forest = document.querySelector(".footer-forest").cloneNode(true)
  forest.querySelectorAll(":not(.near, .far)").forEach((node) => node.remove())
  forest.setAttribute("class", "footer-forest forest")
  forest.setAttribute("data-day", "false")
  return forest.outerHTML
`

/** React names ids by their place on the page, which would change with every new post. */
function nameIds(svg: string) {
  const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map(([, id = ""]) => id)
  return ids.reduce((text, id, index) => text.replaceAll(id, `drawing-${index}`), svg)
}

function toHtml({ id, title, description, drawing, address }: Card, forest: string) {
  const kind = !title ? "home" : drawing ? "post" : "page"
  return `<div id="card" class="${kind}">
    <header><img src="/icon-512.png" alt=""><div><p class="name">Ömer Gülçiçek</p>
    <p class="job">${readJobTitle(id.slice(0, 2))}</p></div></header>
    ${drawing && `<span class="post-thumbnail drawing">${nameIds(drawing)}</span>`}
    ${title && `<main><h1>${title}</h1><p>${description}</p></main>`}
    ${forest}<footer>${SITE}${address}</footer></div>`
}

/** Shows a card, with the largest title that leaves the bottom row free, and waits for its files. */
const SHOW_CARD = `
  document.body.innerHTML = html
  const title = document.querySelector("#card h1")
  if (title) {
    const text = document.querySelector("#card main")
    const fits = (size) => {
      title.style.fontSize = size + "px"
      const lines = Math.round(title.offsetHeight / (size * 1.14))
      return lines <= 2 && text.getBoundingClientRect().bottom <= 480
    }
    if (![64, 52, 46, 40].some(fits)) throw new Error("The text does not fit")
  }
  await document.fonts.ready
  const files = [...document.querySelectorAll("#card img, #card image")]
  await Promise.all(files.map(async (node) => {
    const image = new Image()
    image.src = node.getAttribute("src") ?? node.getAttribute("href")
    await image.decode()
  }))
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
`

async function readCards({ run }: ChromePage) {
  const paths = JSON.stringify(getPagePaths("."))
  const cards = await run<Card[]>(
    `${READ_CARDS} return (await Promise.all(${paths}.map(toCards))).flat()`
  )
  const archive = await run<Partial<Record<string, string>>>(READ_ARCHIVE_DRAWINGS)

  return cards.map((card) => {
    // In the list its head rises out of a lower background. Here the background fills the frame.
    if (card.avatar) return { ...card, drawing: portreSvg(card.avatar) }
    const drawing = archive[card.id.split("/").at(-1) ?? ""]
    return drawing && card.drawing.includes("<g></g>")
      ? { ...card, drawing: card.drawing.replace("<g></g>", `<g>${drawing}</g>`) }
      : card
  })
}

/** The look of the drawings, which the pages' HTML does not tell. */
const readLook = () =>
  [...globSync("src/styles/*-thumbnails.css").sort(), "public/icon-512.png"]
    .map((file) => readFileSync(file, "base64"))
    .join("")

const toText = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&nbsp;", " ")
    .replaceAll("&amp;", "&")

/**
 * Draws the image that shows when a page's link is shared, for every page and published post, from
 * the site running at `origin`. Cards that still say and look the same are left alone.
 */
export async function drawShareCards(origin: string, { force = false } = {}) {
  return withChromePage(async (page) => {
    const { send, run } = page
    await send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }]
    })
    await send("Emulation.setDeviceMetricsOverride", {
      width: 1200,
      height: 630,
      deviceScaleFactor: 1,
      mobile: false
    })
    // Any file of the site will do: it only gives the page the site's address.
    await send("Page.navigate", { url: `${origin}/icon-512.png` })
    await waitFor(page, `location.origin === ${JSON.stringify(origin)}`)
    await run(LOAD_STYLES)

    const cards = await readCards(page)
    const forest = await run<string>(READ_FOREST)
    const look = readLook()
    const oldRecord = readRecord()
    const record: Record<string, CardRecord> = {}
    const drawn: string[] = []
    await run(`const style = document.createElement("style")
      style.textContent = ${JSON.stringify(STYLE)}
      document.head.append(style)`)

    for (const card of cards.sort((a, b) => (a.id < b.id ? -1 : 1))) {
      const { id } = card
      const html = toHtml(card, forest)
      const hash = createHash("sha256")
        .update(STYLE + SHOW_CARD + look + html)
        .digest("hex")
        .slice(0, 12)
      const file = join(OUTPUT, `${id}.png`)
      if (
        /^\w+\/(blog|notes)\//.test(id) &&
        !/<(path|rect|circle|image|text|use)/.test(card.drawing)
      ) {
        throw new Error(`The post ${id} has no drawing for its share card`)
      }
      record[id] = { title: toText(card.title), description: toText(card.description), hash }
      if (!force && oldRecord[id]?.hash === hash && existsSync(file)) continue

      await run(`const html = ${JSON.stringify(html)}; ${SHOW_CARD}`).catch((error: unknown) => {
        throw new Error(`Could not draw the share card of ${id}`, { cause: error })
      })
      const { data } = await send("Page.captureScreenshot", { format: "png" })
      mkdirSync(dirname(file), { recursive: true })
      writeFileSync(file, Buffer.from(String(data), "base64"))
      drawn.push(id)
    }

    for (const id of Object.keys(oldRecord)) {
      if (!record[id]) rmSync(join(OUTPUT, `${id}.png`), { force: true })
    }
    if (JSON.stringify(record) !== JSON.stringify(oldRecord)) {
      writeFileSync(RECORD, `${JSON.stringify(record, null, 2)}\n`)
    }
    return drawn
  })
}

async function waitFor({ run }: ChromePage, condition: string) {
  for (let tries = 0; tries < 150; tries++) {
    if (await run<boolean>(`return ${condition}`)) return
    await new Promise((resolve) => setTimeout(resolve, 200))
  }
  throw new Error(`The page for the share cards did not load: ${condition}`)
}
