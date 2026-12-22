import { EmphasizedText } from "@/components/shared/EmphasizedText"
import * as m from "@/paraglide/messages.js"

/** The page's last words. The message holds the line breaks, so it stays one sentence. */
export function ClosingNote() {
  return (
    <p className="text-right text-2xl font-medium tracking-tighter text-balance whitespace-pre-line text-muted-foreground sm:text-3xl">
      <EmphasizedText message={m.profile_closing_note()} />
    </p>
  )
}
