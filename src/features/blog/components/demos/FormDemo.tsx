import type { ReactNode } from "react"

import { panelClass } from "@/features/blog/components/mdx/mdx.styles"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

/** The look of the site's Input for the plain elements the packages hand their props to. */
export const demoInputClass =
  "h-9 w-full min-w-0 rounded-md border border-input bg-background px-3 text-base outline-none transition-[border-color,box-shadow] duration-150 ease-out placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-50 aria-invalid:border-destructive sm:text-sm"

type DemoFieldProps = {
  id: string | undefined
  label: string
  error?: string
  /** The id the input points to with `aria-describedby`. */
  errorId?: string
  children: ReactNode
}

export function DemoField({ id, label, error, errorId, children }: DemoFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm text-muted-foreground">
        {label}
      </label>
      {children}
      {error ? (
        <p id={errorId} className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}

type FormDemoProps = {
  locale: Locale
  /** What the package returns while the reader types. */
  output?: readonly { name: string; value: ReactNode }[]
  children: ReactNode
}

/** A form above the values the package keeps for it, so the reader sees both change together. */
export function FormDemo({ locale, output, children }: FormDemoProps) {
  return (
    <div className={panelClass}>
      <div className="grid gap-x-5 gap-y-4 p-5 sm:grid-cols-2">{children}</div>
      {output ? (
        <div className="flex flex-col gap-3 border-t p-5">
          <p className="text-sm text-muted-foreground">{m.post_demo_output({}, { locale })}</p>
          <dl className="grid grid-cols-2 gap-x-5 gap-y-3 font-mono text-xs sm:grid-cols-3">
            {output.map(({ name, value }) => (
              <div key={name} className="flex min-w-0 flex-col gap-0.5">
                <dt className="text-muted-foreground">{name}</dt>
                <dd className="min-h-8 wrap-anywhere">
                  {value || <span className="text-muted-foreground">–</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
    </div>
  )
}
