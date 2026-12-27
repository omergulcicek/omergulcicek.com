import { lazy, Suspense, useEffect, useState } from "react"

import { ScriptOnce } from "@tanstack/react-router"
import { SearchIcon } from "lucide-react"

import { headerButtonClass } from "@/components/layout/header-button.styles"
import * as m from "@/paraglide/messages.js"

const loadPanel = () => import("@/routes/-SiteSearchPanel")

// The books, films and bookmarks stay out of every page until someone opens the search.
const SiteSearchPanel = lazy(() =>
  loadPanel().then((module) => ({ default: module.SiteSearchPanel }))
)

/**
 * Runs before the first paint, since the server cannot know the keyboard and "Ctrl K" is wider: a
 * later change would move the menu.
 */
const MARK_KEYBOARD = `if (!/Mac|iPhone|iPad/.test(navigator.userAgent)) document.documentElement.dataset.keyboard = "pc"`

/** The header's search button, with ⌘K and Ctrl+K. It is here because it reads every feature. */
export function SiteSearch() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return
      event.preventDefault()
      setOpen((current) => !current)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <>
      <ScriptOnce>{MARK_KEYBOARD}</ScriptOnce>
      <button
        type="button"
        aria-label={m.search_open()}
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+K Control+K"
        onPointerEnter={() => void loadPanel()}
        onClick={() => setOpen(true)}
        className={headerButtonClass}
      >
        <SearchIcon aria-hidden className="size-4" />
        {/* `aria-keyshortcuts` says the same. Only for devices that are likely to have the keys. */}
        <kbd
          aria-hidden
          className="hidden font-mono text-xs opacity-80 sm:[@media(hover:hover)]:inline"
        >
          <span className="[[data-keyboard=pc]_&]:hidden">⌘K</span>
          <span className="hidden [[data-keyboard=pc]_&]:inline">Ctrl K</span>
        </kbd>
      </button>
      {open && (
        <Suspense fallback={null}>
          <SiteSearchPanel onOpenChange={setOpen} />
        </Suspense>
      )}
    </>
  )
}
