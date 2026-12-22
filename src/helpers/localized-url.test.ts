import { afterEach, describe, expect, it } from "vitest"

import { alternateLocaleHref } from "@/helpers/localized-url"

import { baseLocale, overwriteGetLocale } from "@/paraglide/runtime.js"

afterEach(() => overwriteGetLocale(() => baseLocale))

describe("alternateLocaleHref", () => {
  it.each([
    ["/", "/en"],
    ["/blog", "/en/blog"],
    ["/uses", "/en/uses"]
  ])("opens the Turkish page %s in English at %s", (pathname, href) => {
    overwriteGetLocale(() => "tr")
    expect(alternateLocaleHref(pathname)).toEqual({ locale: "en", href })
  })

  it.each([
    ["/en", "/"],
    ["/en/blog", "/blog"],
    ["/en/uses", "/uses"]
  ])("opens the English page %s in Turkish at %s", (pathname, href) => {
    overwriteGetLocale(() => "en")
    expect(alternateLocaleHref(pathname)).toEqual({ locale: "tr", href })
  })
})
