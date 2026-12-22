import { useId } from "react"

import { formatAddress, useViraAddress } from "@virastack/address"

import { DemoField, demoInputClass, FormDemo } from "@/features/blog/components/demos/FormDemo"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

/** `<ViraAddressDemo>`: a Turkish address by its parts, or all at once from the postal code. */
export function AddressDemo({ locale }: { locale: Locale }) {
  const id = useId()
  const {
    getProvinceProps,
    getDistrictProps,
    getNeighbourhoodProps,
    getPostalCodeInputProps,
    postalCodeStatus,
    value
  } = useViraAddress()

  const selects = [
    {
      name: "province",
      label: m.post_address_province({}, { locale }),
      getProps: getProvinceProps
    },
    {
      name: "district",
      label: m.post_address_district({}, { locale }),
      getProps: getDistrictProps
    },
    {
      name: "neighbourhood",
      label: m.post_address_neighbourhood({}, { locale }),
      getProps: getNeighbourhoodProps
    }
  ]
  const postalCodeId = `${id}-postal-code`

  return (
    <FormDemo
      locale={locale}
      output={[
        { name: "province", value: value.province },
        { name: "district", value: value.district },
        { name: "neighbourhood", value: value.neighbourhood },
        { name: "postalCode", value: value.postalCode },
        { name: "postalCodeStatus", value: postalCodeStatus },
        { name: "formatAddress()", value: formatAddress(value, { postalCode: true }) }
      ]}
    >
      <DemoField id={postalCodeId} label={m.post_address_postal_code({}, { locale })}>
        <input
          {...getPostalCodeInputProps({ id: postalCodeId })}
          placeholder="54100"
          className={demoInputClass}
        />
      </DemoField>
      {selects.map(({ name, label, getProps }) => (
        <DemoField key={name} id={`${id}-${name}`} label={label}>
          <select {...getProps({ id: `${id}-${name}` })} className={demoInputClass} />
        </DemoField>
      ))}
    </FormDemo>
  )
}
