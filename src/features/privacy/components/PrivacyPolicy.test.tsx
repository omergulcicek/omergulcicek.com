import { render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { siteConfig } from "@/config/site.config"

import { PelerinPolicy } from "@/features/privacy/components/PelerinPolicy"
import { PortrePolicy } from "@/features/privacy/components/PortrePolicy"
import { SiperPolicy } from "@/features/privacy/components/SiperPolicy"
import { baseLocale, overwriteGetLocale } from "@/paraglide/runtime.js"

afterEach(() => overwriteGetLocale(() => baseLocale))

describe("privacy policies", () => {
  it.each([
    [PelerinPolicy, "tr", "Pelerin gizlilik politikası", "https://www.apple.com/legal/privacy/tr/"],
    [PelerinPolicy, "en", "Pelerin privacy policy", "https://www.apple.com/legal/privacy/en-ww/"],
    [SiperPolicy, "tr", "Siper gizlilik politikası", "https://www.apple.com/legal/privacy/tr/"],
    [SiperPolicy, "en", "Siper privacy policy", "https://www.apple.com/legal/privacy/en-ww/"]
  ] as const)(
    "links Apple's policy and the contact address on %o in %s",
    (Policy, locale, title, url) => {
      overwriteGetLocale(() => locale)
      render(<Policy />)

      expect(screen.getByRole("heading", { level: 1, name: title })).toBeInTheDocument()
      expect(screen.getByRole("link", { name: /apple/i })).toHaveAttribute("href", url)
      expect(screen.getByRole("link", { name: siteConfig.email })).toHaveAttribute(
        "href",
        `mailto:${siteConfig.email}`
      )
    }
  )

  it("keeps the #contact anchor that App Store support links use", () => {
    const { container } = render(<PortrePolicy />)

    expect(container.querySelector("#contact")).toHaveTextContent(siteConfig.email)
  })
})
