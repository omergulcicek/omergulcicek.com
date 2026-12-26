import { fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { CvPreview } from "@/features/experiences/components/CvPreview"
import { getLocale, overwriteGetLocale } from "@/paraglide/runtime.js"

const originalGetLocale = getLocale

afterEach(() => overwriteGetLocale(originalGetLocale))

const openDialog = async () => {
  fireEvent.click(screen.getByRole("link", { name: "CV" }))
  return within(await screen.findByRole("dialog", { name: "CV" }))
}

describe("CvPreview", () => {
  it("is a real link to the PDF in the page's language", () => {
    render(<CvPreview />)

    expect(screen.getByRole("link", { name: "CV" })).toHaveAttribute("href", "/omergulcicek_cv.pdf")
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("leaves a click with a modifier key to the browser", () => {
    render(<CvPreview />)

    expect(fireEvent.click(screen.getByRole("link", { name: "CV" }), { metaKey: true })).toBe(true)
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("previews the first page and switches both links with the language", async () => {
    render(<CvPreview />)
    const dialog = await openDialog()

    expect(dialog.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
      "Türkçe",
      "İngilizce"
    ])
    expect(dialog.getByRole("img")).toHaveAttribute("src", "/media/cv/cv-tr.webp")
    expect(dialog.getByRole("link", { name: "İndir" })).toHaveAttribute("download")

    fireEvent.click(dialog.getByRole("tab", { name: "İngilizce" }))

    expect(await dialog.findByAltText("İngilizce CV'nin ilk sayfası")).toBeInTheDocument()
    for (const name of ["İndir", /^Yeni sekmede aç/]) {
      expect(dialog.getByRole("link", { name })).toHaveAttribute("href", "/omergulcicek_eng_cv.pdf")
    }
  })

  it("closes with Escape and gives the focus back to the link", async () => {
    render(<CvPreview />)
    await openDialog()

    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" })

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
    await waitFor(() => expect(screen.getByRole("link", { name: "CV" })).toHaveFocus())
  })

  it("starts with the English CV on the English pages", async () => {
    overwriteGetLocale(() => "en")
    render(<CvPreview />)

    expect(screen.getByRole("link", { name: "CV" })).toHaveAttribute(
      "href",
      "/omergulcicek_eng_cv.pdf"
    )
    const dialog = await openDialog()
    expect(dialog.getAllByRole("tab")[0]).toHaveTextContent("English")
    expect(dialog.getByRole("img")).toHaveAttribute("src", "/media/cv/cv-en.webp")
  })
})
