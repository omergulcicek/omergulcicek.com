import { Children, isValidElement } from "react"
import type { ReactElement, ReactNode } from "react"

import { cn } from "cn"

import { panelClass } from "@/features/blog/components/mdx/mdx.styles"
import { CHAT_SENDERS } from "@/features/blog/constants/chat-senders.constants"

type ChatMessageProps = {
  from: string
  /** Emoji separated by spaces, such as "😂 👍🏻". */
  reactions?: string
  /** How many members reacted, shown when more than one. */
  reactionCount?: number
  children: ReactNode
}

function Avatar({ name, className }: { name: string; className?: string }) {
  const Logo = CHAT_SENDERS[name]

  return (
    <span
      aria-hidden
      className={cn(
        "grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-xs font-medium",
        className
      )}
    >
      {Logo ? <Logo className="size-3.5" /> : name.charAt(0)}
    </span>
  )
}

/** `<ChatMessage from="Claude">`: one message. `<ChatGroup>` reads its props and draws it. */
export function ChatMessage({ children }: ChatMessageProps) {
  return children
}

/** `<ChatSystem>`: a line from the app itself, such as an encryption notice. */
export function ChatSystem({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-md py-1 text-center text-xs text-balance text-muted-foreground [&_p]:inline">
      {title ? <span className="font-medium text-foreground/80">{title}: </span> : null}
      {children}
    </div>
  )
}

const isMessage = (node: ReactNode): node is ReactElement<ChatMessageProps> =>
  isValidElement(node) && node.type === ChatMessage

function Message({
  from,
  reactions,
  reactionCount = 1,
  isFirst,
  children
}: ChatMessageProps & { isFirst: boolean }) {
  return (
    <div className={cn("flex gap-2.5 sm:pr-16", isFirst ? "mt-3" : "mt-0.5")}>
      {isFirst ? <Avatar name={from} className="mt-0.5" /> : <span className="w-7 shrink-0" />}
      <div className="flex min-w-0 flex-col items-start">
        {isFirst ? (
          <p className="mb-1 text-xs text-muted-foreground">{from}</p>
        ) : (
          <p className="sr-only">{from}</p>
        )}
        <div
          className={cn(
            "rounded-2xl bg-secondary px-3 py-1.5 leading-relaxed text-pretty [&_p+p]:mt-2",
            isFirst && "rounded-tl-sm"
          )}
        >
          {children}
        </div>
        {reactions ? (
          // Rests on the edge of the bubble, as messaging apps show it.
          <p className="-mt-1.5 mb-1 ml-2 flex items-center gap-1 rounded-full bg-secondary px-1.5 py-0.5 text-xs leading-none ring-2 ring-card">
            {reactions}
            {reactionCount > 1 ? (
              <span className="font-mono text-muted-foreground tabular-nums">{reactionCount}</span>
            ) : null}
          </p>
        ) : null}
      </div>
    </div>
  )
}

type ChatGroupProps = {
  name: string
  /** The line under the name, such as "12 çevrimiçi". */
  status?: string
  children: ReactNode
}

/**
 * `<ChatGroup>`: a group chat. Messages in a row from one member share one avatar and one name, so
 * a long conversation stays light.
 */
export function ChatGroup({ name, status, children }: ChatGroupProps) {
  const items = Children.toArray(children)
  const members = [...new Set(items.filter(isMessage).map(({ props }) => props.from))]

  return (
    <figure aria-label={name} className={cn(panelClass, "not-prose text-sm")}>
      <figcaption className="flex items-center gap-3 border-b px-4 py-3">
        <span className="flex -space-x-2">
          {members.map((member) => (
            <Avatar key={member} name={member} className="ring-2 ring-card" />
          ))}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="font-medium">{name}</span>
          {status ? <span className="truncate text-xs text-muted-foreground">{status}</span> : null}
        </span>
      </figcaption>
      <div className="px-4 pt-3 pb-5">
        {items.map((item, index) => {
          if (!isMessage(item)) return item
          const previous = items[index - 1]
          const isFirst = !isMessage(previous) || previous.props.from !== item.props.from

          return <Message key={item.key} {...item.props} isFirst={isFirst} />
        })}
      </div>
    </figure>
  )
}
