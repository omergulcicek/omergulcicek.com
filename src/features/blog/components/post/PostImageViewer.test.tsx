import { useRef } from "react"

import { screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, expect, it, vi } from "vitest"

import { PostImageViewer } from "@/features/blog/components/post/PostImageViewer"
import { stubDialog } from "@/test/dialog"
import { renderWithProviders } from "@/test/render"

afterEach(() => vi.unstubAllGlobals())

const renderButton = (name: string) =>
  `<button data-zoom="/${name}.webp" data-width="800" data-height="600"><img src="/${name}-small.webp" alt="${name}"></button>`

function Post() {
  const contentRef = useRef<HTMLDivElement>(null)
  const html = ["balon", "at"].map(renderButton).join("")

  return (
    <>
      <div ref={contentRef} dangerouslySetInnerHTML={{ __html: html }} />
      <PostImageViewer contentRef={contentRef} html={html} />
    </>
  )
}

it("opens an image of the post, moves to the next with the arrow key and closes", async () => {
  stubDialog()
  // jsdom has no layout, so every element looks hidden.
  vi.spyOn(HTMLElement.prototype, "offsetParent", "get").mockReturnValue(document.body)
  const user = userEvent.setup()
  renderWithProviders(<Post />)

  await user.click(screen.getByRole("button", { name: "balon" }))
  const dialog = screen.getByRole("dialog", { name: "balon" })
  expect(within(dialog).getByText("1 / 2")).toBeVisible()

  await user.keyboard("{ArrowRight}{ArrowRight}")
  expect(within(dialog).getByText("1 / 2")).toBeVisible()

  await user.click(within(dialog).getByRole("button", { name: "Önceki görsel" }))
  expect(within(dialog).getByText("2 / 2")).toBeVisible()
  expect(dialog).toHaveAccessibleName("at")

  await user.click(within(dialog).getByRole("button", { name: "Görseli kapat" }))
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
})
