import { useId } from "react"

import { useViraMask } from "@virastack/mask"
import { createMask } from "@virastack/mask/server"
import { useForm, useWatch } from "react-hook-form"

import { DemoField, demoInputClass, FormDemo } from "@/features/blog/components/demos/FormDemo"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

type CardForm = { card: string; expiry: string; cvv: string }

const EMPTY_CARD: CardForm = { card: "", expiry: "", cvv: "" }

/** The masks of the form again, to print the text the input shows next to the plain one. */
const SHOWN_MASKS = { card: createMask("card"), expiry: createMask("expiry") }

/** A CVV shows as typed. */
const formatShown = (name: keyof CardForm, value = "") =>
  value && name !== "cvv" ? SHOWN_MASKS[name].format(value) : value

/** The texts of the error keys this form can get from the mask. */
function getErrorText(key: string | undefined, locale: Locale) {
  switch (key) {
    case "card.incomplete":
      return m.post_mask_card_incomplete({}, { locale })
    case "card.invalid":
      return m.post_mask_card_invalid({}, { locale })
    case "expiry.incomplete":
      return m.post_mask_expiry_incomplete({}, { locale })
    case "expiry.invalid":
      return m.post_mask_expiry_invalid({}, { locale })
    case "expiry.min":
      return m.post_mask_expiry_expired({}, { locale })
    case "cvv.incomplete":
      return m.post_mask_cvv_incomplete({}, { locale })
    default:
      return key
  }
}

/** `<ViraMaskDemo>`: a card form. The inputs show the masked text, the form keeps the plain one. */
export function MaskDemo({ locale }: { locale: Locale }) {
  const id = useId()
  const form = useForm<CardForm>({ defaultValues: EMPTY_CARD, mode: "onChange" })
  const values = useWatch({ control: form.control })
  const { errors } = form.formState
  const inputs = useViraMask(form, {
    card: "card",
    expiry: "expiry",
    cvv: { preset: "cvv", from: "card" }
  })
  const fields = [
    { name: "card", label: m.post_mask_card({}, { locale }), placeholder: "0000 0000 0000 0000" },
    { name: "expiry", label: m.post_mask_expiry({}, { locale }), placeholder: "12/28" },
    { name: "cvv", label: "CVV", placeholder: "123" }
  ] as const

  return (
    <FormDemo locale={locale}>
      {fields.map(({ name, label, placeholder }) => {
        const inputId = `${id}-${name}`
        const error = getErrorText(errors[name]?.message, locale)

        return (
          <DemoField
            key={name}
            id={inputId}
            label={label}
            error={error}
            errorId={`${inputId}-error`}
          >
            <input
              {...inputs[name]}
              id={inputId}
              placeholder={placeholder}
              // A demo card must not end up in, or come from, the browser's saved ones.
              autoComplete="off"
              aria-describedby={error ? `${inputId}-error` : undefined}
              className={demoInputClass}
            />
            <dl className="flex flex-col gap-0.5 text-xs">
              {[
                { term: m.post_mask_value({}, { locale }), text: values[name] },
                { term: m.post_mask_shown({}, { locale }), text: formatShown(name, values[name]) }
              ].map(({ term, text }) => (
                <div key={term} className="flex gap-1.5">
                  <dt className="text-muted-foreground">{term}</dt>
                  <dd className="font-mono">{text || "–"}</dd>
                </div>
              ))}
            </dl>
          </DemoField>
        )
      })}
    </FormDemo>
  )
}
