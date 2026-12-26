import { useEffect } from "react"
import type { RefObject } from "react"

import { useRouter } from "@tanstack/react-router"

import { getLocale } from "@/paraglide/runtime.js"

const COPIED_MS = 2000
/** The header with some air, so a folded block does not end up under it. */
const HEADER_OFFSET = 80

/** Copies the whole block, also the part a folded one hides. */
async function copyCode(button: HTMLButtonElement) {
  const code = button.closest("figure")?.querySelector("pre")?.textContent
  if (!code || "copied" in button.dataset) return

  try {
    await navigator.clipboard.writeText(code)
  } catch (error) {
    // The browser can refuse; the code can still be selected by hand.
    console.error(new Error("Could not copy the code", { cause: error }))
    return
  }

  const label = button.ariaLabel
  button.dataset.copied = ""
  button.ariaLabel = button.dataset.copiedLabel ?? label
  window.setTimeout(() => {
    delete button.dataset.copied
    button.ariaLabel = label
  }, COPIED_MS)
}

function toggleFold(button: HTMLButtonElement) {
  const block = button.closest("figure")
  const text = button.querySelector("span")
  if (!block || !text) return

  const isOpening = "folded" in block.dataset
  if (isOpening) delete block.dataset.folded
  else block.dataset.folded = ""

  // The two labels trade places.
  const nextLabel = button.dataset.lessLabel ?? ""
  button.dataset.lessLabel = text.textContent
  text.textContent = nextLabel
  button.ariaExpanded = `${isOpening}`

  // Folding from the end of a long block would leave the reader far below it.
  const { top } = block.getBoundingClientRect()
  if (!isOpening && top < HEADER_OFFSET)
    window.scrollBy({ top: top - HEADER_OFFSET, behavior: "instant" })
}

/** Makes the arrow of a source lead back to the number the reader came from. */
function pointSourceBack(number: HTMLAnchorElement) {
  const source = document.getElementById(decodeURIComponent(number.hash.slice(1)))
  const arrow = source?.querySelector("[data-footnote-backref]")
  arrow?.setAttribute("href", `#${number.id}`)
}

/** Plays the muted recordings while they are on screen, unless the reader prefers less motion. */
function playVideosInView(container: HTMLElement) {
  const videos = container.querySelectorAll<HTMLVideoElement>("video[data-autoplay]")
  if (videos.length === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => undefined
  }

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!(target instanceof HTMLVideoElement)) continue
      // The browser may refuse to start it; the controls are there for that.
      if (isIntersecting) target.play().catch(() => undefined)
      else target.pause()
    }
  })
  for (const video of videos) observer.observe(video)

  return () => observer.disconnect()
}

/**
 * Brings the static HTML of a post to life: the buttons of its code blocks, its recordings, its sources, and its
 * links to other pages of the site, which open without a page load. The HTML is outside of React,
 * so one listener on the container serves all of it.
 */
export function usePostContent(ref: RefObject<HTMLElement | null>, html: string) {
  const { history } = useRouter()

  useEffect(() => {
    const container = ref.current
    if (!container) return

    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return

      const copyButton = event.target.closest<HTMLButtonElement>("[data-copy-code]")
      if (copyButton) void copyCode(copyButton)

      const foldButton = event.target.closest<HTMLButtonElement>("[data-fold-code]")
      if (foldButton) toggleFold(foldButton)

      const number = event.target.closest<HTMLAnchorElement>("a[data-footnote-ref]")
      if (number) pointSourceBack(number)

      const link = event.target.closest("a")
      const path = link?.getAttribute("href")
      const isPlainClick =
        event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
      if (!link || !path?.startsWith("/") || !isPlainClick) return

      // A file is not a page, and a page in the other language needs a full load.
      const isPage = !link.pathname.includes(".")
      const isEnglish = /^\/en(?:\/|$)/.test(link.pathname)
      if (!isPage || isEnglish !== (getLocale() === "en")) return

      event.preventDefault()
      history.push(path)
    }

    container.addEventListener("click", onClick)
    const stopVideos = playVideosInView(container)
    return () => {
      container.removeEventListener("click", onClick)
      stopVideos()
    }
  }, [ref, html, history])
}
