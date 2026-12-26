import { useState } from "react"

import { CheckIcon, LinkIcon } from "lucide-react"
import { useTimeout } from "usehooks-ts"

import { LinkedinIcon } from "@/components/shared/icons/linkedin"
import { XIcon } from "@/components/shared/icons/x"
import * as m from "@/paraglide/messages.js"

const COPIED_MS = 2000

const buttonClass =
  "grid size-9 place-items-center rounded-md text-muted-foreground transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"

type PostShareProps = { title: string; url: string }

/** Copies the address of the post or opens a share window with it. */
export function PostShare({ title, url }: PostShareProps) {
  const [isCopied, setIsCopied] = useState(false)
  useTimeout(() => setIsCopied(false), isCopied ? COPIED_MS : null)

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setIsCopied(true)
    } catch (error) {
      // The browser can refuse; the address bar still has the link.
      console.error(new Error("Could not copy the link", { cause: error }))
    }
  }

  const networks = [
    {
      label: m.post_share_x(),
      href: `https://x.com/intent/post?${new URLSearchParams({ text: title, url })}`,
      Icon: XIcon
    },
    {
      label: m.post_share_linkedin(),
      href: `https://www.linkedin.com/sharing/share-offsite/?${new URLSearchParams({ url })}`,
      Icon: LinkedinIcon
    }
  ]
  const CopyIcon = isCopied ? CheckIcon : LinkIcon

  return (
    <div role="group" aria-label={m.post_share()} className="-ml-2.5 flex items-center">
      <button
        type="button"
        onClick={() => void copy()}
        className="flex h-9 items-center gap-2 rounded-md px-2.5 text-sm text-muted-foreground transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <CopyIcon aria-hidden className="size-4" />
        <span aria-live="polite">{isCopied ? m.post_share_copied() : m.post_share_copy()}</span>
      </button>
      {networks.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className={buttonClass}
        >
          <Icon className="size-3.5" />
        </a>
      ))}
    </div>
  )
}
