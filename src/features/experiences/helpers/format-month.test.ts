import { describe, expect, it } from "vitest"

import { formatMonth } from "@/features/experiences/helpers/format-month"

describe("formatMonth", () => {
  it("writes the month in the given language", () => {
    expect(formatMonth("2025-08", "tr")).toBe("Ağu 2025")
    expect(formatMonth("2025-08", "en")).toBe("Aug 2025")
  })

  it("keeps January in its own year", () => {
    expect(formatMonth("2022-01", "en")).toBe("Jan 2022")
  })
})
