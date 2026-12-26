import { fireEvent, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it } from "vitest"

import { Library } from "@/features/books/components/Library"
import { librarySearchSchema } from "@/features/books/schemas/book.schema"
import { renderWithProviders } from "@/test/render"

const renderPage = (searchParams = "") =>
  renderWithProviders(<Library />, {
    route: { path: "/{-$lang}/library", validateSearch: librarySearchSchema },
    initialPath: "/library",
    searchParams
  })

const getHeadings = () => screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)

it("starts with the noted books, then previews every shelf", async () => {
  const user = userEvent.setup()
  renderPage()

  const shelf = await screen.findByRole("region", { name: "Tarih" })
  expect(getHeadings()[0]).toBe("Üzerine yazdığım kitaplar")
  expect(within(shelf).getAllByRole("listitem")).toHaveLength(8)

  await user.click(within(shelf).getByRole("button", { name: "96 kitabın tümünü göster" }))
  expect(within(shelf).getAllByRole("listitem")).toHaveLength(96)
  expect(
    within(shelf)
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent)
  ).toEqual(["Roma ve Bizans", "Türkler ve Selçuklular", "Osmanlı", "Cumhuriyet"])
})

it("opens an old genre link and marks its shelf", async () => {
  renderPage("?genre=sufism")

  expect(await screen.findByRole("status")).toHaveTextContent("17 kitap")
  expect(getHeadings()).toEqual(["Tasavvuf"])
  expect(screen.getByRole("link", { name: "İslam ve tasavvuf 51" })).toHaveAttribute(
    "aria-current",
    "page"
  )
})

it("searches while typing, keeps the words in the URL and says when nothing matches", async () => {
  const user = userEvent.setup()
  const { history } = renderPage()
  const input = await screen.findByRole("searchbox", { name: "Kitap ya da yazar ara" })

  await user.type(input, "inalcik")
  await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("7 kitap"))
  expect(input).toHaveValue("inalcik")
  expect(history.location.search).toBe("?q=inalcik")

  await user.type(input, "zzz")
  expect(await screen.findByText('"inalcikzzz" için kitap bulamadım.')).toBeInTheDocument()
})

it("draws the Islam shelf from the right and lists the Quran first", async () => {
  renderPage("?genre=islam")

  const shelf = await screen.findByRole("link", { name: "İslam ve tasavvuf 51" })
  const spines = [...shelf.querySelectorAll<HTMLElement>("[data-book]")]
  expect(spines[0]?.dataset["book"]).toBe("hamid-aytac-kuran-i-kerim")
  expect(spines[0]?.parentElement).toHaveAttribute("dir", "rtl")

  expect(getHeadings()[0]).toBe("Kur'an-ı Kerim ve meal")
  const quran = screen.getByRole("region", { name: "Kur'an-ı Kerim ve meal" })
  expect(within(quran).getAllByRole("listitem")[0]).toHaveTextContent("Kur'an-ı Kerim")
})

it("shows the pointed book above its shelf and keeps it between two books", async () => {
  const { container } = renderPage()
  const getPreview = () => container.querySelector('[data-slot="book-preview"]')

  const shelf = await screen.findByRole("link", { name: "Tarih 96" })
  const spine = shelf.querySelector<HTMLElement>('[data-book^="spqr"]')
  if (!spine?.parentElement) throw new Error("The spine is not on the shelf")

  fireEvent.pointerOver(spine, { pointerType: "mouse" })
  expect(getPreview()).toHaveTextContent("SPQRMary Beard")
  fireEvent.pointerOver(spine.parentElement, { pointerType: "mouse" })
  expect(getPreview()).toHaveTextContent("SPQRMary Beard")
  fireEvent.pointerOut(spine.parentElement, { relatedTarget: document.body })
  expect(getPreview()).not.toBeInTheDocument()
})
