import type { ReactNode } from "react"

import { InfoIcon, TriangleAlertIcon } from "lucide-react"

type NoticeProps = {
  title: string
  /** `warning` marks content that has gone out of date, `info` a side note. */
  variant?: "info" | "warning"
  children?: ReactNode
}

/** `<BlogNotice>`: a note the reader should see before going on. */
export function Notice({ title, variant = "info", children }: NoticeProps) {
  const Icon = variant === "warning" ? TriangleAlertIcon : InfoIcon

  return (
    <aside className="not-prose grid grid-cols-[1rem_minmax(0,1fr)] gap-x-3 gap-y-1 rounded-xl bg-card px-4 py-3.5 text-sm leading-relaxed">
      <Icon aria-hidden className="mt-[0.2rem] size-4 text-muted-foreground" />
      <p className="font-medium">{title}</p>
      <div className="post-links col-start-2 text-pretty text-muted-foreground [&_code]:font-mono [&_code]:text-mono-sm [&_code]:text-foreground [&_strong]:font-medium [&_strong]:text-foreground">
        {children}
      </div>
    </aside>
  )
}
