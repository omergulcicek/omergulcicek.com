import type { ReactNode } from "react"

import { cn } from "cn"

import { chatBubbleTextClass } from "@/features/blog/components/mdx/chat.styles"

type MdxChatSystemProps = {
  /** A bold label before the text, such as "Grup açıklaması". */
  title?: string
  children: ReactNode
}

/** `<ChatSystem>`: a centered line from the app itself, such as an encryption notice. */
export function MdxChatSystem({ title, children }: MdxChatSystemProps) {
  return (
    <div role="listitem" className="my-1 flex justify-center">
      <div
        className={cn(
          "max-w-[90%] rounded-lg bg-background/70 px-3 py-1.5 text-center text-xs text-muted-foreground",
          chatBubbleTextClass
        )}
      >
        {title && <p className="font-medium text-foreground">{title}</p>}
        {children}
      </div>
    </div>
  )
}
