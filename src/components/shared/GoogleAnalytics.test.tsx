import { waitFor } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"

import { GoogleAnalytics } from "@/components/shared/GoogleAnalytics"
import { renderWithProviders } from "@/test/render"

const getScript = () => document.getElementById("google-analytics")

afterEach(() => {
  getScript()?.remove()
  delete window.dataLayer
})

it("queues real arguments objects, because Google skips arrays", async () => {
  renderWithProviders(<GoogleAnalytics gaId="G-TEST" />, { route: { path: "/" } })

  await waitFor(() => expect(getScript()).toBeInTheDocument(), { timeout: 3000 })
  const queue = window.dataLayer ?? []
  expect(queue.map((entry) => Object.prototype.toString.call(entry))).toEqual(
    Array(3).fill("[object Arguments]")
  )
  expect(queue.map((entry) => (entry as unknown[])[0])).toEqual(["js", "config", "event"])
})

it("loads nothing without an id", async () => {
  const { container } = renderWithProviders(<GoogleAnalytics />, { route: { path: "/" } })
  await new Promise((resolve) => setTimeout(resolve, 50))

  expect(container).toBeEmptyDOMElement()
  expect(window.dataLayer).toBeUndefined()
})
