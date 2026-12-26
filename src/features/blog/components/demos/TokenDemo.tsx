import { useState } from "react"
import type { CSSProperties } from "react"

import { CheckIcon, HeartIcon } from "lucide-react"
import { cn } from "cn"

import { buttonVariants } from "@/components/ui/button"
import { OptionGroup } from "@/features/blog/components/demos/OptionGroup"
import { panelClass } from "@/features/blog/components/mdx/mdx.styles"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

/** Tailwind's own values, written out because it only emits the palette colors a page uses. */
const COLORS = {
  "teal-400": "oklch(0.777 0.152 181.912)",
  "pink-400": "oklch(0.718 0.202 349.761)",
  "violet-400": "oklch(0.702 0.183 293.541)",
  "orange-400": "oklch(0.75 0.183 55.934)",
  "sky-400": "oklch(0.746 0.16 232.661)",
  "yellow-400": "oklch(0.852 0.199 91.936)"
}

type Color = keyof typeof COLORS

/** Colors written by hand drift apart: three files, three choices. */
const DRIFTED: readonly Color[] = ["orange-400", "sky-400", "yellow-400"]
const TOKEN_START: Color = "sky-400"

const FILES = [
  { file: "Button.tsx", utility: "bg" },
  { file: "Checkbox.tsx", utility: "bg" },
  { file: "Icon.tsx", utility: "text" }
]

type PreviewProps = { colors: readonly Color[]; locale: Locale }

/** A button, a checkbox and an icon, each in its own color. */
function Preview({ colors: [button, checkbox, icon], locale }: PreviewProps) {
  const getStyle = (color: Color | undefined): CSSProperties & Record<"--demo-color", string> => ({
    "--demo-color": color ? COLORS[color] : ""
  })

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 rounded-lg bg-background px-4 py-7 *:transition-colors *:duration-150">
      <span
        style={getStyle(button)}
        className={cn(
          buttonVariants({ size: "sm" }),
          "pointer-events-none bg-(--demo-color) text-background"
        )}
      >
        {m.post_token_save({}, { locale })}
      </span>
      <span className="flex items-center gap-2 text-sm">
        <span
          style={getStyle(checkbox)}
          className="grid size-4 place-items-center rounded-sm bg-(--demo-color) text-background"
        >
          <CheckIcon aria-hidden className="size-3" strokeWidth={3} />
        </span>
        {m.post_token_agree({}, { locale })}
      </span>
      <HeartIcon
        aria-hidden
        style={getStyle(icon)}
        className="size-5 fill-(--demo-color) text-(--demo-color)"
      />
    </div>
  )
}

/**
 * `<TokenDemo>`: the same three components twice. With colors written by hand, a new color takes
 * one edit per file; with a `--brand` token, one line changes all of them.
 */
export function TokenDemo({ locale }: { locale: Locale }) {
  const [picked, setPicked] = useState<Color | null>(null)
  const [editedCount, setEditedCount] = useState(0)
  const [colors, setColors] = useState(DRIFTED)

  /** Edits the next file by hand, or the first one after a new pick. */
  function editFile(index: number, color: Color) {
    setColors((current) => current.map((item, place) => (place === index ? color : item)))
    setEditedCount(index + 1)
  }

  const tokenColor = picked ?? TOKEN_START
  const isDone = editedCount === FILES.length
  const cardClass = "flex flex-col gap-4 p-5"
  const codeClass = "flex min-h-18 flex-col gap-1.5 font-mono text-xs"
  const statusClass = "mt-auto flex min-h-8 items-center justify-between gap-3 text-sm"

  return (
    <div className={panelClass}>
      <OptionGroup
        label={m.post_token_pick({}, { locale })}
        options={[
          { value: "teal-400" as const, label: m.post_token_teal({}, { locale }) },
          { value: "pink-400" as const, label: m.post_token_pink({}, { locale }) },
          { value: "violet-400" as const, label: m.post_token_violet({}, { locale }) }
        ].map(({ value, label }) => ({
          value,
          label: (
            <>
              <span
                aria-hidden
                className="size-2.5 rounded-full"
                style={{ background: COLORS[value] }}
              />
              {label}
            </>
          )
        }))}
        value={picked}
        onChange={(color) => {
          setPicked(color)
          editFile(0, color)
        }}
        className="border-b p-2.5"
      />
      <div className="grid sm:grid-cols-2">
        <div className={cn(cardClass, "border-b sm:border-r sm:border-b-0")}>
          <p className="text-sm font-medium">{m.post_token_without({}, { locale })}</p>
          <Preview colors={colors} locale={locale} />
          <ul className={codeClass}>
            {FILES.map(({ file, utility }, index) => (
              <li key={file} className="flex justify-between gap-2">
                <span className="text-muted-foreground">{file}</span>
                <span className={cn(index >= editedCount && "text-muted-foreground")}>
                  {utility}-{colors[index]}
                </span>
              </li>
            ))}
          </ul>
          <div className={statusClass}>
            <span aria-live="polite" className="text-muted-foreground">
              {picked === null
                ? m.post_token_start_without({}, { locale })
                : isDone
                  ? m.post_token_files_done({}, { locale })
                  : m.post_token_files({ count: editedCount }, { locale })}
            </span>
            {picked !== null && !isDone ? (
              <button
                type="button"
                onClick={() => editFile(editedCount, picked)}
                className={buttonVariants({ variant: "secondary", size: "sm" })}
              >
                {m.post_token_next_file({}, { locale })}
              </button>
            ) : null}
          </div>
        </div>
        <div className={cardClass}>
          <p className="text-sm font-medium">{m.post_token_with({}, { locale })}</p>
          <Preview colors={[tokenColor, tokenColor, tokenColor]} locale={locale} />
          <div className={codeClass}>
            <p className="flex justify-between gap-2">
              <span className="text-muted-foreground">--brand</span>
              {tokenColor}
            </p>
            <p className="text-muted-foreground">Button, Checkbox, Icon → var(--brand)</p>
          </div>
          <p aria-live="polite" className={cn(statusClass, "text-muted-foreground")}>
            {picked === null
              ? m.post_token_start_with({}, { locale })
              : m.post_token_one_line({}, { locale })}
          </p>
        </div>
      </div>
    </div>
  )
}
