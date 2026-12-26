import { useState } from "react"

import { useViraPassword } from "@virastack/password"
import { definePolicy } from "@virastack/password/strength"
import { cn } from "cn"

import { DemoField, demoInputClass, FormDemo } from "@/features/blog/components/demos/FormDemo"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

/** The package's default: 15 to 64 characters, and no rule about which ones. */
const POLICY = definePolicy()

function getLevelText(level: string, locale: Locale) {
  switch (level) {
    case "strong":
      return m.post_password_level_strong({}, { locale })
    case "good":
      return m.post_password_level_good({}, { locale })
    case "fair":
      return m.post_password_level_fair({}, { locale })
    default:
      return m.post_password_level_weak({}, { locale })
  }
}

function getIssueText(issue: string, locale: Locale) {
  switch (issue) {
    case "password.tooShort":
      return m.post_password_issue_too_short({}, { locale })
    case "password.common":
      return m.post_password_issue_common({}, { locale })
    case "password.repetitive":
      return m.post_password_issue_repetitive({}, { locale })
    case "password.mismatch":
      return m.post_password_issue_mismatch({}, { locale })
    default:
      return issue
  }
}

type PasswordFieldProps = { label: string; field: ReturnType<typeof useViraPassword> }

function PasswordField({ label, field }: PasswordFieldProps) {
  return (
    <DemoField id={field.inputProps.id} label={label}>
      <div className="relative">
        <input {...field.inputProps} className={cn(demoInputClass, "pr-10")} />
        <button
          {...field.btnProps}
          className="absolute top-0.5 right-0.5 grid size-8 place-items-center rounded-md text-muted-foreground transition-colors duration-150 ease-out outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-4"
        />
      </div>
    </DemoField>
  )
}

/** `<ViraPasswordDemo>`: a new password with its confirmation. */
export function PasswordDemo({ locale }: { locale: Locale }) {
  const [value, setValue] = useState("")
  const btnProps = { "aria-label": m.post_password_toggle({}, { locale }) }
  const password = useViraPassword({
    policy: POLICY,
    btnProps,
    inputProps: { onChange: (event) => setValue(event.target.value) }
  })
  const confirmation = useViraPassword({ matchWith: value, btnProps })
  const issues = [...password.issues, ...confirmation.issues]

  return (
    <FormDemo
      locale={locale}
      output={[
        {
          name: "level",
          value: (
            <span {...password.strengthProps}>
              {password.strength && value ? getLevelText(password.strength.level, locale) : "–"}
            </span>
          )
        },
        { name: "issues", value: issues.map((issue) => getIssueText(issue, locale)).join(", ") },
        { name: "matches", value: confirmation.matches === null ? "" : `${confirmation.matches}` }
      ]}
    >
      <PasswordField label={m.post_password_new({}, { locale })} field={password} />
      <PasswordField label={m.post_password_confirm({}, { locale })} field={confirmation} />
    </FormDemo>
  )
}
