import { buttonVariants } from "@/components/ui/button"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

/** The library calls its primary button `default`, so the two names differ there. */
const VARIANTS = [
  { label: "Primary", variant: "default" },
  { label: "Secondary", variant: "secondary" },
  { label: "Outline", variant: "outline" },
  { label: "Ghost", variant: "ghost" },
  { label: "Link", variant: "link" },
  { label: "Destructive", variant: "destructive" }
] as const

/** `<ButtonVariants>`: the button variants of shadcn/ui, from the strongest to the weakest. */
export function ButtonVariants({ locale }: { locale: Locale }) {
  return (
    <figure className="not-prose">
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-3">
        {VARIANTS.map(({ label, variant }) => (
          <li key={variant} className="flex flex-col items-center gap-4 bg-background pt-8 pb-3">
            {/* They do nothing but show their hover, press and focus. */}
            <button type="button" className={buttonVariants({ variant })}>
              {label}
            </button>
            <code className="font-mono text-xs text-muted-foreground">{variant}</code>
          </li>
        ))}
      </ul>
      <figcaption className="mt-2.5 text-sm text-balance text-muted-foreground">
        {m.post_button_variants_caption({}, { locale })}
      </figcaption>
    </figure>
  )
}
