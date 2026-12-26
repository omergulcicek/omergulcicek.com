import type { ReactNode } from "react"

import { cn } from "cn"

type OptionGroupProps<T extends string> = {
  label: string
  options: readonly { value: T; label: ReactNode }[]
  /** Null while nothing is picked. */
  value: T | null
  onChange: (value: T) => void
  className?: string
}

/** The row of choices on top of a demo. */
export function OptionGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  className
}: OptionGroupProps<T>) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-1", className)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className="inline-flex h-8 items-center gap-2 rounded-md px-2.5 text-sm text-muted-foreground transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-pressed:bg-secondary aria-pressed:text-foreground"
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
