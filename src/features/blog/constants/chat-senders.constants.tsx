import type { ReactNode } from "react"

import { cn } from "cn"

import { ClaudeAiIcon } from "@/components/ui/svgs/claudeAiIcon"
import { CursorDark } from "@/components/ui/svgs/cursorDark"
import { CursorLight } from "@/components/ui/svgs/cursorLight"
import { Gemini } from "@/components/ui/svgs/gemini"
import { Midjourney } from "@/components/ui/svgs/midjourney"
import { Openai } from "@/components/ui/svgs/openai"

const logoClass = "size-4"

type ChatSender = {
  /** Text color of the sender's name, like a group chat gives each member one color. */
  nameClass: string
  /** The sender's logo, shown as its avatar; decorative, since the name is written out. */
  logo: ReactNode
}

/**
 * Senders a post's `<ChatGroup>` knows by name. Logos come from svgl (src/components/ui/svgs).
 * A sender not listed here gets its initial on a neutral avatar.
 */
export const CHAT_SENDERS: Readonly<Record<string, ChatSender>> = {
  ChatGPT: {
    nameClass: "text-emerald-700 dark:text-emerald-400",
    logo: <Openai aria-hidden className={logoClass} />
  },
  Claude: {
    nameClass: "text-orange-700 dark:text-orange-400",
    logo: <ClaudeAiIcon aria-hidden className={logoClass} />
  },
  Gemini: {
    nameClass: "text-blue-700 dark:text-blue-400",
    logo: <Gemini aria-hidden className={logoClass} />
  },
  Cursor: {
    nameClass: "text-violet-700 dark:text-violet-400",
    logo: (
      <>
        <CursorLight aria-hidden className={cn(logoClass, "dark:hidden")} />
        <CursorDark aria-hidden className={cn("hidden", logoClass, "dark:block")} />
      </>
    )
  },
  Midjourney: {
    nameClass: "text-pink-700 dark:text-pink-400",
    logo: <Midjourney aria-hidden className={logoClass} />
  }
}
