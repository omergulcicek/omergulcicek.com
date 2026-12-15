import type { ReactNode } from "react"

import { cn } from "cn"

import { chatBubbleTextClass } from "@/features/blog/components/mdx/chat.styles"
import { CHAT_SENDERS } from "@/features/blog/constants/chat-senders.constants"

type MdxChatMessageProps = {
  /** The sender's name; known names get their logo and color. */
  from: string
  /** Emoji reactions under the bubble, separated by spaces, such as "😂 👍🏻". */
  reactions?: string
  /** How many members reacted; shown beside the emoji when more than one. */
  reactionCount?: number
  children: ReactNode
}

/** `<ChatMessage from="Claude">`: one message bubble with its sender's logo and name. */
export function MdxChatMessage({ from, reactions, reactionCount, children }: MdxChatMessageProps) {
  const sender = CHAT_SENDERS[from]
  const emojis = reactions?.split(" ").filter(Boolean) ?? []

  return (
    <div
      role="listitem"
      className={cn("flex items-end gap-2 pr-8 sm:pr-16", emojis.length > 0 && "mb-3")}
    >
      <span
        aria-hidden
        className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-background text-xs font-semibold text-foreground"
      >
        {sender?.logo ?? from.charAt(0)}
      </span>
      <div className="relative min-w-0 rounded-2xl rounded-bl-sm border border-border bg-background px-3 py-2 shadow-xs">
        <p className={cn("text-xs font-semibold", sender?.nameClass ?? "text-foreground")}>
          {from}
        </p>
        <div className={cn("mt-0.5 text-foreground", chatBubbleTextClass)}>{children}</div>
        {emojis.length > 0 && (
          // Hangs off the bubble's bottom edge, the way a messaging app shows reactions.
          <span className="absolute -bottom-3.5 left-3 flex items-center gap-0.5 rounded-full border border-border bg-background px-1.5 py-0.5 text-xs leading-none shadow-xs">
            {emojis.map((emoji) => (
              <span key={emoji}>{emoji}</span>
            ))}
            {reactionCount !== undefined && reactionCount > 1 && (
              <span className="ml-0.5 text-muted-foreground tabular-nums">{reactionCount}</span>
            )}
          </span>
        )}
      </div>
    </div>
  )
}
