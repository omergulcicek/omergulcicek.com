import type { ComponentType } from "react"

import { ClaudeCodeIcon } from "@/components/shared/icons/claude-code"
import { CursorIcon } from "@/components/shared/icons/cursor"
import { ReactIcon } from "@/components/shared/icons/react"
import { TanStackIcon } from "@/components/shared/icons/tanstack"
import { TypeScriptIcon } from "@/components/shared/icons/typescript"
import type { DeskKey } from "@/features/uses/constants/desk-keyboard.constants"
import { ChromeIcon } from "@/features/uses/icons/chrome"
import { FigmaIcon } from "@/features/uses/icons/figma"
import { TailwindIcon } from "@/features/uses/icons/tailwind"
import { VercelIcon } from "@/features/uses/icons/vercel"

type DeskTool = {
  name: string
  icon: ComponentType<{ x?: number; y?: number; width?: number; height?: number }>
  color: string
  /** The key that types it, a letter of its name. */
  key: DeskKey
  /** The code it is typed into: its line, the first character's column and the text around the name. */
  code: { line: number; column: number; before: string; after: string }
}

const WHITE = "#edecec"

/** In typing order, which is also their order in the dock. */
export const DESK_TOOLS: readonly DeskTool[] = [
  {
    name: "Cursor",
    icon: CursorIcon,
    color: WHITE,
    key: { row: 4, column: 4.25, width: 1 },
    code: { line: 1, column: 2, before: "editor: ", after: "," }
  },
  {
    name: "Claude Code",
    icon: ClaudeCodeIcon,
    color: "#d97757",
    key: { row: 3, column: 1.75, width: 1 },
    code: { line: 2, column: 2, before: "agent: ", after: "," }
  },
  {
    name: "TypeScript",
    icon: TypeScriptIcon,
    color: "#4a90e2",
    key: { row: 2, column: 10.5, width: 1 },
    code: { line: 3, column: 2, before: "stack: [", after: "," }
  },
  {
    name: "React",
    icon: ReactIcon,
    color: "#58c4dc",
    key: { row: 2, column: 4.5, width: 1 },
    code: { line: 3, column: 23, before: " ", after: "," }
  },
  {
    name: "TanStack",
    icon: TanStackIcon,
    color: WHITE,
    key: { row: 4, column: 7.25, width: 1 },
    code: { line: 3, column: 32, before: " ", after: "," }
  },
  {
    name: "Tailwind",
    icon: TailwindIcon,
    color: "#38bdf8",
    key: { row: 2, column: 8.5, width: 1 },
    code: { line: 3, column: 44, before: " ", after: "]," }
  },
  {
    name: "Figma",
    icon: FigmaIcon,
    color: "#a259ff",
    key: { row: 3, column: 5.75, width: 1 },
    code: { line: 4, column: 2, before: "design: ", after: "," }
  },
  {
    name: "Chrome",
    icon: ChromeIcon,
    color: "#fbc116",
    key: { row: 4, column: 8.25, width: 1 },
    code: { line: 5, column: 2, before: "browser: ", after: "," }
  },
  {
    name: "Vercel",
    icon: VercelIcon,
    color: WHITE,
    key: { row: 3, column: 9.75, width: 1 },
    code: { line: 6, column: 2, before: "hosting: ", after: "" }
  }
]

/** The whole animation of `uses-cover.css`, until the last logo has landed. */
export const DESK_COVER_MS = 3400
