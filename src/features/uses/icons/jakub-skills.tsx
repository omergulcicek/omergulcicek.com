import { cn } from "cn"

import image from "@/assets/uses-jakub-skills.webp"

/** The author's picture; the skills have no logo. */
export function JakubSkillsIcon({ className }: { className?: string }) {
  return (
    <img
      src={image}
      alt=""
      width={40}
      height={40}
      className={cn("object-contain", "rounded-full", className)}
    />
  )
}
