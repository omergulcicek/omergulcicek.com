import type { ReactNode } from "react"

import { UsersIcon } from "lucide-react"

type MdxChatGroupProps = {
  /** The group's name, shown in the header. */
  name: string
  /** The line under the name, such as "12 çevrimiçi". */
  status?: string
  children: ReactNode
}

/** `<ChatGroup>`: a group chat shown as a phone messaging screen; holds the messages below. */
export function MdxChatGroup({ name, status, children }: MdxChatGroupProps) {
  return (
    <figure
      aria-label={name}
      className="not-prose my-8 overflow-hidden rounded-2xl border border-border bg-muted"
    >
      <figcaption className="flex items-center gap-3 border-b border-border bg-background px-4 py-3">
        <span
          aria-hidden
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground"
        >
          <UsersIcon className="size-5" />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="truncate font-medium text-foreground">{name}</span>
          {status && <span className="text-xs text-muted-foreground">{status}</span>}
        </span>
      </figcaption>
      <div role="list" className="flex flex-col gap-2 px-3 py-4 text-sm sm:px-4">
        {children}
      </div>
    </figure>
  )
}
