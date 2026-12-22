import type { ComponentProps, JSX } from "react"

import { CursorIcon } from "@/components/shared/icons/cursor"
import { ClaudeIcon } from "@/features/blog/icons/claude"
import { GeminiIcon } from "@/features/blog/icons/gemini"
import { MidjourneyIcon } from "@/features/blog/icons/midjourney"
import { OpenAiIcon } from "@/features/blog/icons/openai"

/** The members `<ChatGroup>` knows by name. Another one shows its first letter. */
export const CHAT_SENDERS: Partial<Record<string, (props: ComponentProps<"svg">) => JSX.Element>> =
  {
    ChatGPT: OpenAiIcon,
    Claude: ClaudeIcon,
    Gemini: GeminiIcon,
    Cursor: CursorIcon,
    Midjourney: MidjourneyIcon
  }
