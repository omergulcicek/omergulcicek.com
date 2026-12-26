import type { ComponentProps } from "react"

import { CheckIcon, ChevronDownIcon, CopyIcon } from "lucide-react"
import { cn } from "cn"

import { panelClass } from "@/features/blog/components/mdx/mdx.styles"
import { CODE_LANGUAGE_LABELS } from "@/features/blog/constants/code-languages.constants"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

/** A longer block starts folded. */
const FOLD_AFTER_LINES = 24

type CodeBlockProps = ComponentProps<"pre"> & {
  "data-title"?: string
  "data-language"?: string
  "data-lines"?: number
  locale: Locale
}

/**
 * A block of code under its file name or language. Copying and unfolding are plain buttons that
 * `usePostContent` brings to life, since this is static HTML in the browser.
 */
export function CodeBlock({
  "data-title": title,
  "data-language": language = "text",
  "data-lines": lines = 0,
  locale,
  className,
  children,
  tabIndex: _tabIndex,
  ...props
}: CodeBlockProps) {
  const label = title ?? (language === "text" ? null : (CODE_LANGUAGE_LABELS[language] ?? language))
  const isFoldable = lines > FOLD_AFTER_LINES
  const copy = (
    <button
      type="button"
      data-copy-code
      data-copied-label={m.post_code_copied({}, { locale })}
      aria-label={m.post_code_copy({}, { locale })}
      className="group/copy grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 data-copied:text-foreground"
    >
      <CopyIcon aria-hidden className="size-3.5 group-data-copied/copy:hidden" />
      <CheckIcon aria-hidden className="hidden size-3.5 group-data-copied/copy:block" />
    </button>
  )

  return (
    <figure
      data-code
      data-folded={isFoldable ? "" : undefined}
      className={cn(panelClass, "group/code not-prose")}
    >
      {label ? (
        <figcaption className="flex h-10 items-center justify-between gap-3 pr-1.5 pl-4 font-mono text-xs text-muted-foreground">
          <span className="truncate">{label}</span>
          {copy}
        </figcaption>
      ) : (
        <div className="absolute top-1 right-1.5 z-1 rounded-md bg-card">{copy}</div>
      )}
      <pre
        {...props}
        tabIndex={0}
        className={cn(
          className,
          "[scrollbar-width:thin] overflow-x-auto px-4 pb-4 font-mono text-[0.8125rem] leading-6 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset",
          label ? "pt-0.5" : "pt-4 pr-12",
          isFoldable && "group-data-folded/code:max-h-108 group-data-folded/code:overflow-y-hidden"
        )}
      >
        {children}
      </pre>
      {isFoldable ? (
        <button
          type="button"
          data-fold-code
          data-less-label={m.post_code_less({}, { locale })}
          aria-expanded={false}
          className="flex h-10 w-full items-center justify-center gap-1.5 border-t text-sm text-muted-foreground transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset"
        >
          <span>{m.post_code_more({ lines }, { locale })}</span>
          <ChevronDownIcon
            aria-hidden
            className="size-3.5 transition-transform duration-150 ease-out group-not-data-folded/code:-scale-y-100 motion-reduce:transition-none"
          />
        </button>
      ) : null}
    </figure>
  )
}
