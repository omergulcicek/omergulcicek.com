import {
  HeadsetIcon,
  KeyboardIcon,
  LaptopIcon,
  MonitorIcon,
  MouseIcon,
  SquareTerminalIcon
} from "lucide-react"

import { ClaudeCodeIcon } from "@/components/shared/icons/claude-code"
import { CursorIcon } from "@/components/shared/icons/cursor"
import { GithubIcon } from "@/components/shared/icons/github"
import { NextjsIcon } from "@/components/shared/icons/nextjs"
import { ReactIcon } from "@/components/shared/icons/react"
import { TanStackIcon } from "@/components/shared/icons/tanstack"
import { TypeScriptIcon } from "@/components/shared/icons/typescript"
import { ViraStackIcon } from "@/components/shared/icons/virastack"
import { ChromeIcon } from "@/features/uses/icons/chrome"
import { EmilSkillsIcon } from "@/features/uses/icons/emil-skills"
import { FigmaIcon } from "@/features/uses/icons/figma"
import { GitIcon } from "@/features/uses/icons/git"
import { JakubSkillsIcon } from "@/features/uses/icons/jakub-skills"
import { PnpmIcon } from "@/features/uses/icons/pnpm"
import { ReactHookFormIcon } from "@/features/uses/icons/react-hook-form"
import { ShadcnIcon } from "@/features/uses/icons/shadcn"
import { SupabaseIcon } from "@/features/uses/icons/supabase"
import { TailwindIcon } from "@/features/uses/icons/tailwind"
import { VercelIcon } from "@/features/uses/icons/vercel"
import { ZodIcon } from "@/features/uses/icons/zod"
import { ZustandIcon } from "@/features/uses/icons/zustand"
import type { UsesSection } from "@/features/uses/types/uses.types"
import * as m from "@/paraglide/messages.js"

export const USES_SECTIONS: readonly UsesSection[] = [
  {
    id: "hardware",
    title: m.uses_hardware,
    items: [
      { name: 'MacBook Pro 13"', icon: LaptopIcon, note: m.uses_macbook_note },
      {
        name: "ASUS ROG Swift PG27UCDM",
        icon: MonitorIcon,
        note: m.uses_monitor_note,
        href: "https://rog.asus.com/tr/monitors/27-to-31-5-inches/rog-swift-oled-pg27ucdm/"
      },
      {
        name: "Logitech G513",
        icon: KeyboardIcon,
        note: m.uses_keyboard_note,
        href: "https://www.logitechg.com/tr-tr/shop/p/g513-backlit-mechanical-gaming-keyboard.920-009322"
      },
      {
        name: "Logitech G703 HERO",
        icon: MouseIcon,
        note: m.uses_mouse_note,
        href: "https://www.logitechg.com/tr-tr/shop/p/g703-hero-wireless-gaming-mouse.910-005640"
      },
      {
        name: "Logitech G733",
        icon: HeadsetIcon,
        note: m.uses_headset_note,
        href: "https://www.logitechg.com/tr-tr/shop/p/g733-rgb-wireless-headset.981-000864"
      }
    ]
  },
  {
    id: "editor",
    title: m.uses_editor,
    items: [
      { name: "Cursor", icon: CursorIcon, note: m.uses_cursor_note, href: "https://cursor.com" },
      { name: "macOS Terminal", icon: SquareTerminalIcon, note: m.uses_terminal_note },
      { name: "pnpm", icon: PnpmIcon, note: m.uses_pnpm_note, href: "https://pnpm.io" },
      { name: "Git", icon: GitIcon, href: "https://git-scm.com" }
    ]
  },
  {
    id: "ai",
    title: m.uses_ai,
    items: [
      {
        name: "Claude Code",
        icon: ClaudeCodeIcon,
        note: m.uses_claude_code_note,
        href: "https://claude.com/claude-code"
      },
      {
        name: "ViraStack AI",
        icon: ViraStackIcon,
        note: m.uses_virastack_ai_note,
        href: "https://github.com/virastack/ai"
      },
      {
        name: "emilkowalski/skills",
        icon: EmilSkillsIcon,
        note: m.uses_emil_skills_note,
        href: "https://github.com/emilkowalski/skills"
      },
      {
        name: "jakubkrehel/skills",
        icon: JakubSkillsIcon,
        note: m.uses_jakub_skills_note,
        href: "https://github.com/jakubkrehel/skills"
      }
    ]
  },
  {
    id: "stack",
    title: m.uses_stack,
    items: [
      {
        name: "TypeScript",
        icon: TypeScriptIcon,
        note: m.uses_typescript_note,
        href: "https://www.typescriptlang.org"
      },
      { name: "React", icon: ReactIcon, note: m.uses_react_note, href: "https://react.dev" },
      { name: "Next.js", icon: NextjsIcon, note: m.uses_nextjs_note, href: "https://nextjs.org" },
      {
        name: "TanStack",
        icon: TanStackIcon,
        note: m.uses_tanstack_note,
        href: "https://tanstack.com"
      },
      {
        name: "Tailwind CSS",
        icon: TailwindIcon,
        note: m.uses_tailwind_note,
        href: "https://tailwindcss.com"
      },
      {
        name: "shadcn/ui",
        icon: ShadcnIcon,
        note: m.uses_shadcn_note,
        href: "https://ui.shadcn.com"
      },
      {
        name: "React Hook Form",
        icon: ReactHookFormIcon,
        note: m.uses_react_hook_form_note,
        href: "https://react-hook-form.com"
      },
      { name: "Zod", icon: ZodIcon, note: m.uses_zod_note, href: "https://zod.dev" },
      {
        name: "Zustand",
        icon: ZustandIcon,
        note: m.uses_zustand_note,
        href: "https://zustand.docs.pmnd.rs"
      },
      {
        name: "Supabase",
        icon: SupabaseIcon,
        note: m.uses_supabase_note,
        href: "https://supabase.com"
      }
    ]
  },
  {
    id: "infrastructure",
    title: m.uses_infrastructure,
    items: [
      { name: "Vercel", icon: VercelIcon, note: m.uses_vercel_note, href: "https://vercel.com" },
      {
        name: "GitHub",
        icon: GithubIcon,
        note: m.uses_github_note,
        href: "https://github.com/omergulcicek"
      },
      { name: "Figma", icon: FigmaIcon, href: "https://figma.com" },
      {
        name: "Chrome",
        icon: ChromeIcon,
        note: m.uses_chrome_note,
        href: "https://www.google.com/chrome/"
      }
    ]
  }
]
