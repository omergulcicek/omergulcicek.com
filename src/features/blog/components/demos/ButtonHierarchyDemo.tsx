import { useState } from "react"

import { ArrowUpRightIcon } from "lucide-react"
import { cn } from "cn"

import { buttonVariants } from "@/components/ui/button"
import { OptionGroup } from "@/features/blog/components/demos/OptionGroup"
import { mdxLinkClass, panelClass } from "@/features/blog/components/mdx/mdx.styles"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

/** How much weight a button carries, mapped to the closest look the site's own Button has. */
type Weight = "filled" | "secondary" | "outline" | "subtle"

type Label = "save" | "cancel" | "draft" | "ok"

type Layout = {
  align: "start" | "end"
  buttons: readonly { label: Label; weight: Weight; primary?: boolean }[]
}

type System = {
  id: string
  name: string
  source: string
  page: Layout | null
  dialog: Layout | null
}

const WEIGHT_VARIANT = {
  filled: "default",
  secondary: "secondary",
  outline: "outline",
  subtle: "ghost"
} as const satisfies Record<Weight, "default" | "secondary" | "outline" | "ghost">

/**
 * Only what each source documents: a context it says nothing about stays null, so the demo
 * never invents a rule for a system.
 */
const SYSTEMS = [
  {
    id: "apple",
    name: "Apple HIG",
    source: "https://developer.apple.com/design/human-interface-guidelines/alerts",
    page: null,
    dialog: {
      align: "end",
      buttons: [
        { label: "cancel", weight: "outline" },
        { label: "save", weight: "filled", primary: true }
      ]
    }
  },
  {
    id: "material",
    name: "Google · Material 3",
    source: "https://developer.android.com/develop/ui/compose/components/dialog",
    page: null,
    dialog: {
      align: "end",
      buttons: [
        { label: "cancel", weight: "subtle" },
        { label: "save", weight: "subtle", primary: true }
      ]
    }
  },
  {
    id: "carbon",
    name: "IBM · Carbon",
    source: "https://carbondesignsystem.com/components/button/usage",
    page: {
      align: "start",
      buttons: [
        { label: "save", weight: "filled", primary: true },
        { label: "cancel", weight: "secondary" }
      ]
    },
    dialog: {
      align: "end",
      buttons: [
        { label: "cancel", weight: "secondary" },
        { label: "save", weight: "filled", primary: true }
      ]
    }
  },
  {
    id: "primer",
    name: "GitHub · Primer",
    source: "https://primer.style/product/components/button/guidelines/",
    page: null,
    dialog: {
      align: "end",
      buttons: [
        { label: "cancel", weight: "outline" },
        { label: "save", weight: "filled", primary: true }
      ]
    }
  },
  {
    id: "atlassian",
    name: "Atlassian",
    source: "https://atlassian.design/components/modal-dialog/usage",
    page: null,
    dialog: {
      align: "end",
      buttons: [
        { label: "cancel", weight: "subtle" },
        { label: "save", weight: "filled", primary: true }
      ]
    }
  },
  {
    id: "fluent",
    name: "Microsoft · Fluent 2",
    source: "https://fluent2.microsoft.design/components/web/react/core/button/usage",
    page: {
      align: "start",
      buttons: [
        { label: "save", weight: "filled", primary: true },
        { label: "cancel", weight: "outline" }
      ]
    },
    dialog: null
  },
  {
    id: "spectrum",
    name: "Adobe · Spectrum",
    source: "https://spectrum.adobe.com/web/rsp/components/button-group",
    page: {
      align: "start",
      buttons: [
        { label: "save", weight: "filled", primary: true },
        { label: "cancel", weight: "outline" }
      ]
    },
    dialog: {
      align: "end",
      buttons: [
        { label: "cancel", weight: "outline" },
        { label: "save", weight: "filled", primary: true }
      ]
    }
  },
  {
    id: "govuk",
    name: "GOV.UK",
    source: "https://design-system.service.gov.uk/components/button/",
    page: {
      align: "start",
      buttons: [
        { label: "save", weight: "filled", primary: true },
        { label: "draft", weight: "secondary" }
      ]
    },
    dialog: null
  },
  {
    id: "windows",
    name: "Windows · NN/g",
    source: "https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/",
    page: null,
    dialog: {
      align: "end",
      buttons: [
        { label: "ok", weight: "filled", primary: true },
        { label: "cancel", weight: "outline" }
      ]
    }
  }
] as const satisfies readonly System[]

type SystemId = (typeof SYSTEMS)[number]["id"]

function getRule(id: SystemId, locale: Locale) {
  const options = { locale }
  switch (id) {
    case "apple":
      return m.post_buttons_rule_apple({}, options)
    case "material":
      return m.post_buttons_rule_material({}, options)
    case "carbon":
      return m.post_buttons_rule_carbon({}, options)
    case "primer":
      return m.post_buttons_rule_primer({}, options)
    case "atlassian":
      return m.post_buttons_rule_atlassian({}, options)
    case "fluent":
      return m.post_buttons_rule_fluent({}, options)
    case "spectrum":
      return m.post_buttons_rule_spectrum({}, options)
    case "govuk":
      return m.post_buttons_rule_govuk({}, options)
    case "windows":
      return m.post_buttons_rule_windows({}, options)
  }
}

function getLabel(label: Label, locale: Locale) {
  const options = { locale }
  switch (label) {
    case "save":
      return m.post_buttons_save({}, options)
    case "cancel":
      return m.post_buttons_cancel({}, options)
    case "draft":
      return m.post_buttons_draft({}, options)
    case "ok":
      return m.post_buttons_ok({}, options)
  }
}

type PreviewProps = { title: string; layout: Layout | null; isDialog: boolean; locale: Locale }

/** A page or a dialog with the two actions where the system puts them. */
function Preview({ title, layout, isDialog, locale }: PreviewProps) {
  const isPrimaryFirst = layout?.buttons[0]?.primary

  return (
    <div className="flex flex-col gap-3 p-5">
      <p className="text-sm text-muted-foreground">{title}</p>
      {layout ? (
        <div
          className={cn(
            "flex flex-1 flex-col gap-5 rounded-lg p-4",
            isDialog ? "bg-secondary" : "bg-background"
          )}
        >
          <div aria-hidden className="flex flex-col gap-2">
            <span className="h-2 w-2/5 rounded-full bg-foreground/25" />
            <span className="h-1.5 w-full rounded-full bg-foreground/10" />
            <span className="h-1.5 w-3/4 rounded-full bg-foreground/10" />
          </div>
          <div className={cn("flex flex-wrap gap-2", layout.align === "end" && "justify-end")}>
            {layout.buttons.map(({ label, weight }) => (
              // Drawn, not clickable: only the order and the weight matter here.
              <span
                key={label}
                className={cn(
                  buttonVariants({ variant: WEIGHT_VARIANT[weight], size: "sm" }),
                  "pointer-events-none"
                )}
              >
                {getLabel(label, locale)}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <p className="grid min-h-30 flex-1 place-items-center rounded-lg border border-dashed p-4 text-center text-sm text-balance text-muted-foreground">
          {m.post_buttons_none({}, { locale })}
        </p>
      )}
      <p className="min-h-4 text-xs text-muted-foreground">
        {layout &&
          (isPrimaryFirst
            ? m.post_buttons_primary_left({}, { locale })
            : m.post_buttons_primary_right({}, { locale }))}
      </p>
    </div>
  )
}

/**
 * `<ButtonHierarchyDemo>`: the same two actions as each design system lays them out. The reader
 * sees where the systems agree (one primary button) and where they do not (its side).
 */
export function ButtonHierarchyDemo({ locale }: { locale: Locale }) {
  const [selectedId, setSelectedId] = useState<SystemId>("apple")
  const { name, source, page, dialog } = SYSTEMS.find(({ id }) => id === selectedId) ?? SYSTEMS[0]

  return (
    <div className={panelClass}>
      <OptionGroup
        label={m.post_buttons_pick({}, { locale })}
        options={SYSTEMS.map((system) => ({ value: system.id, label: system.name }))}
        value={selectedId}
        onChange={setSelectedId}
        className="border-b p-2.5"
      />
      <div className="grid sm:grid-cols-2 sm:[&>*+*]:pl-0">
        <Preview
          title={m.post_buttons_page({}, { locale })}
          layout={page}
          isDialog={false}
          locale={locale}
        />
        <Preview
          title={m.post_buttons_dialog({}, { locale })}
          layout={dialog}
          isDialog
          locale={locale}
        />
      </div>
      <div className="flex flex-col gap-2 border-t px-5 py-4 text-sm sm:min-h-28">
        <p aria-live="polite" className="text-pretty">
          {getRule(selectedId, locale)}
        </p>
        <a
          href={source}
          target="_blank"
          rel="noreferrer"
          className={cn(mdxLinkClass, "flex w-fit items-center gap-1 text-muted-foreground")}
        >
          {name}
          <ArrowUpRightIcon aria-hidden className="size-3.5" />
        </a>
      </div>
    </div>
  )
}
