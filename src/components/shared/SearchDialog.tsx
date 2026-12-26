import { useRef, useState } from "react"

import { useRouter } from "@tanstack/react-router"
import { ArrowUpRightIcon, SearchIcon } from "lucide-react"
import { Dialog } from "@base-ui/react/dialog"
import { Command } from "cmdk"

import { searchItems } from "@/helpers/search-items"
import type { SearchIndex, SearchItem } from "@/helpers/search-items"

import * as m from "@/paraglide/messages.js"

const GROUP_LIMIT = 6

type SearchDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  index: SearchIndex
  /** Some items are still on their way. */
  loading: boolean
}

/** The site's search: cmdk for the list and its keys, Base UI for the dialog around it. */
export function SearchDialog({ open, onOpenChange, index, loading }: SearchDialogProps) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState("")
  const results = searchItems(index, query, GROUP_LIMIT)

  const select = ({ href, external, reload }: SearchItem) => {
    onOpenChange(false)
    if (external) window.open(href, "_blank", "noopener,noreferrer")
    else if (reload) window.location.assign(href)
    else void router.navigate({ href })
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        {/* It opens from the keyboard and often, so it appears at once, without an animation. */}
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/60" />
        <Dialog.Popup
          initialFocus={inputRef}
          // Held at the top, so the field stays in place while the list below it changes.
          className="fixed inset-x-4 top-4 z-50 mx-auto max-w-xl overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-2xl ring-1 ring-foreground/10 outline-none sm:top-[14vh]"
        >
          <Dialog.Title className="sr-only">{m.search_title()}</Dialog.Title>
          <Command shouldFilter={false} loop label={m.search_title()}>
            <div className="flex items-center gap-3 border-b border-border px-4">
              <SearchIcon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
              <Command.Input
                ref={inputRef}
                value={query}
                onValueChange={(value) => {
                  setQuery(value)
                  // After cmdk, which scrolls to the item that was selected before the new results.
                  requestAnimationFrame(() => listRef.current?.scrollTo({ top: 0 }))
                }}
                placeholder={m.search_placeholder()}
                // 16px keeps iOS from zooming in on the field.
                className="h-12 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
              />
              <Dialog.Close className="-mr-1 shrink-0 rounded-md px-1.5 py-1 text-xs text-muted-foreground transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50">
                {m.search_close()}
              </Dialog.Close>
            </div>
            <Command.List
              ref={listRef}
              // Without anchoring: better matches that arrive above must not push the list down.
              className="max-h-[min(26rem,60dvh)] scroll-py-2 overflow-y-auto overscroll-contain p-2 [overflow-anchor:none]"
            >
              <Command.Empty className="px-2 py-8 text-center text-sm text-muted-foreground">
                {loading ? m.search_loading() : m.search_empty()}
              </Command.Empty>
              {results.map(({ id, heading, items, total }) => (
                <Command.Group
                  key={id}
                  value={id}
                  heading={
                    <>
                      {heading}
                      {total > items.length && (
                        <span className="ml-1.5 font-mono tabular-nums">{total}</span>
                      )}
                    </>
                  }
                  className="not-last:mb-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted-foreground"
                >
                  {items.map((item) => (
                    <Command.Item
                      key={item.id}
                      value={item.id}
                      lang={item.lang}
                      onSelect={() => select(item)}
                      className="flex min-h-10 cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm select-none data-[selected=true]:bg-accent"
                    >
                      <span className="truncate sm:max-w-3/4 sm:shrink-0">{item.label}</span>
                      {item.detail && (
                        <span className="hidden min-w-0 truncate text-muted-foreground sm:block">
                          {item.detail}
                        </span>
                      )}
                      {item.external && (
                        <>
                          <ArrowUpRightIcon
                            aria-hidden
                            className="ml-auto size-4 shrink-0 text-muted-foreground"
                          />
                          <span className="sr-only">({m.projects_opens_new_tab()})</span>
                        </>
                      )}
                    </Command.Item>
                  ))}
                </Command.Group>
              ))}
            </Command.List>
          </Command>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
