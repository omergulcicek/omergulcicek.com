import { useState, useSyncExternalStore } from "react"
import type { CSSProperties, ReactNode } from "react"

import { ArrowUpRightIcon, RotateCcwIcon } from "lucide-react"
import { cn } from "cn"

import { OptionGroup } from "@/features/blog/components/demos/OptionGroup"
import { mdxLinkClass, panelClass } from "@/features/blog/components/mdx/mdx.styles"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

type Option = { label: string; css: string }

type CssDemoProps = {
  locale: Locale
  /** Shown before the declaration, such as "select::picker-icon". */
  selector?: string
  options: readonly [Option, ...Option[]]
  isSupported: () => boolean
  /** The browser support table of the feature. */
  caniuse: string
  /** Puts a button next to the options that starts the preview again. */
  canReplay?: boolean
  children: (css: string) => ReactNode
}

const subscribeToNothing = () => () => undefined

/** One new CSS feature: pick a value, see it at work, read its line of CSS. */
function CssDemo({
  locale,
  selector,
  options,
  isSupported,
  caniuse,
  canReplay = false,
  children
}: CssDemoProps) {
  const [selected, setSelected] = useState(options[0].label)
  const [round, setRound] = useState(0)
  // The server cannot know, so the first paint shows no warning.
  const supported = useSyncExternalStore(subscribeToNothing, isSupported, () => true)
  const { css } = options.find(({ label }) => label === selected) ?? options[0]

  return (
    <div className={panelClass}>
      <div className="flex items-center justify-between gap-2 border-b p-2.5">
        <OptionGroup
          label={m.post_css_value({}, { locale })}
          options={options.map(({ label }) => ({ value: label, label }))}
          value={selected}
          onChange={setSelected}
        />
        {canReplay ? (
          <button
            type="button"
            onClick={() => setRound(round + 1)}
            aria-label={m.post_css_replay({}, { locale })}
            className="grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <RotateCcwIcon aria-hidden className="size-4" />
          </button>
        ) : null}
      </div>
      {/* A new key starts the animations of the preview again. */}
      <div key={round} className="grid min-h-48 place-items-center bg-background/50 p-6">
        {children(css)}
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t px-4 py-3 text-sm">
        <code className="font-mono text-mono-sm">
          {selector ? `${selector} { ${css}; }` : `${css};`}
        </code>
        <a
          href={caniuse}
          target="_blank"
          rel="noreferrer"
          className={cn(mdxLinkClass, "flex items-center gap-1 text-muted-foreground")}
        >
          {m.post_css_support({}, { locale })}
          <ArrowUpRightIcon aria-hidden className="size-3.5" />
        </a>
        {supported ? null : (
          <p className="basis-full text-muted-foreground">
            {m.post_css_unsupported({}, { locale })}
          </p>
        )}
      </div>
    </div>
  )
}

/** Turns "clip-path: circle(40%)" into a style React sets as it is, also for properties it does not know. */
function parseStyle(css: string): CSSProperties {
  const [name = "", value = ""] = css.split(/:\s(.*)/)
  const property = name.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase())

  return { [property]: value }
}

type DemoProps = { locale: Locale }

export function CornerShapeDemo({ locale }: DemoProps) {
  return (
    <CssDemo
      locale={locale}
      options={[
        { label: "scoop", css: "corner-shape: scoop" },
        { label: "bevel", css: "corner-shape: bevel" },
        { label: "notch", css: "corner-shape: notch" },
        { label: "squircle", css: "corner-shape: squircle" },
        { label: "round", css: "corner-shape: round" }
      ]}
      isSupported={() => CSS.supports("corner-shape", "squircle")}
      caniuse="https://caniuse.com/wf-corner-shape"
    >
      {(css) => (
        <div
          style={parseStyle(css)}
          className="h-28 w-full max-w-64 rounded-[2rem] bg-foreground transition-[corner-shape] duration-300 ease-out motion-reduce:transition-none"
        />
      )}
    </CssDemo>
  )
}

export function ClipPathDemo({ locale }: DemoProps) {
  return (
    <CssDemo
      locale={locale}
      options={[
        { label: "circle", css: "clip-path: circle(40% at 50% 50%)" },
        { label: "ellipse", css: "clip-path: ellipse(45% 35% at 50% 50%)" },
        { label: "polygon", css: "clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" },
        { label: "inset", css: "clip-path: inset(15% 10% round 12%)" }
      ]}
      isSupported={() => CSS.supports("clip-path", "circle(50%)")}
      caniuse="https://caniuse.com/css-clip-path"
    >
      {(css) => (
        // The dashed box is the element before it is clipped.
        <div className="border border-dashed border-foreground/25">
          <div style={parseStyle(css)} className="size-36 bg-foreground" />
        </div>
      )}
    </CssDemo>
  )
}

/** `::picker-icon` is a pseudo-element, which only a class can reach. */
const PICKER_ICON_CLASSES: Partial<Record<string, string>> = {
  'content: "🔥"': "[&::picker-icon]:content-['🔥']",
  'content: "🧠"': "[&::picker-icon]:content-['🧠']",
  'content: "🌊"': "[&::picker-icon]:content-['🌊']",
  'content: "💎"': "[&::picker-icon]:content-['💎']"
}

export function PickerIconDemo({ locale }: DemoProps) {
  return (
    <CssDemo
      locale={locale}
      selector="select::picker-icon"
      options={[
        { label: "🔥", css: 'content: "🔥"' },
        { label: "🧠", css: 'content: "🧠"' },
        { label: "🌊", css: 'content: "🌊"' },
        { label: "💎", css: 'content: "💎"' }
      ]}
      isSupported={() => CSS.supports("selector(::picker-icon)")}
      caniuse="https://caniuse.com/mdn-css_selectors_picker-icon"
    >
      {(css) => (
        <select
          aria-label="::picker-icon"
          className={cn(
            "h-10 w-48 [appearance:base-select] items-center rounded-md border border-input bg-card px-3 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::picker(select)]:mt-1 [&::picker(select)]:[appearance:base-select] [&::picker(select)]:rounded-md [&::picker(select)]:border [&::picker(select)]:border-input [&::picker(select)]:bg-card [&::picker(select)]:p-1",
            PICKER_ICON_CLASSES[css]
          )}
        >
          {["HTML", "CSS", "JavaScript"].map((language) => (
            <option key={language} className="rounded-sm px-2 py-1.5 hover:bg-secondary">
              {language}
            </option>
          ))}
        </select>
      )}
    </CssDemo>
  )
}

export function StretchDemo({ locale }: DemoProps) {
  return (
    <CssDemo
      locale={locale}
      options={[
        { label: "100%", css: "width: 100%" },
        { label: "stretch", css: "width: stretch" }
      ]}
      isSupported={() => CSS.supports("width", "stretch")}
      caniuse="https://caniuse.com/css-width-stretch"
    >
      {(css) => (
        <div className="w-full max-w-72 border border-dashed border-foreground/40">
          <div
            style={parseStyle(css)}
            className="m-4 rounded-sm bg-foreground px-3 py-2.5 font-mono text-xs text-background"
          >
            margin: 1rem
          </div>
        </div>
      )}
    </CssDemo>
  )
}

export function TextBoxDemo({ locale }: DemoProps) {
  return (
    <CssDemo
      locale={locale}
      options={[
        { label: "normal", css: "text-box: normal" },
        { label: "trim-both", css: "text-box: trim-both cap alphabetic" }
      ]}
      isSupported={() => CSS.supports("text-box", "trim-both cap alphabetic")}
      caniuse="https://caniuse.com/mdn-css_properties_text-box"
    >
      {(css) => (
        <p
          style={parseStyle(css)}
          className="bg-foreground px-3 text-4xl font-semibold text-background"
        >
          TEXT BOX
        </p>
      )}
    </CssDemo>
  )
}

export function SiblingIndexDemo({ locale }: DemoProps) {
  return (
    <CssDemo
      locale={locale}
      options={[
        { label: "100ms", css: "animation-delay: calc(sibling-index() * 100ms)" },
        { label: "250ms", css: "animation-delay: calc(sibling-index() * 250ms)" }
      ]}
      isSupported={() => CSS.supports("width", "calc(sibling-index() * 1px)")}
      caniuse="https://caniuse.com/wf-sibling-count"
      canReplay
    >
      {(css) => (
        <ul key={css} className="flex h-20 items-end gap-2">
          {[1, 2, 3, 4, 5].map((index) => (
            <li
              key={index}
              style={parseStyle(css)}
              className="sibling-demo-item grid size-10 place-items-center rounded-md bg-foreground font-mono text-sm text-background"
            >
              {index}
            </li>
          ))}
        </ul>
      )}
    </CssDemo>
  )
}
