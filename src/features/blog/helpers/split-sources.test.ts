import { expect, it } from "vitest"

import { splitSources } from "@/features/blog/helpers/split-sources"

const FOOTNOTES = '<section data-footnotes="true" class="footnotes"><h2>Kaynaklar</h2></section>'
const OLD_LIST = '<h2 id="kaynaklar">Kaynaklar</h2><ol></ol>'

it("cuts before the footnotes", () => {
  expect(splitSources(`<p>Text</p>${FOOTNOTES}`)).toEqual({
    text: "<p>Text</p>",
    sources: FOOTNOTES
  })
})

it("gives the source list of an older post the look of the footnotes", () => {
  expect(splitSources(`<p>Text</p>${OLD_LIST}`)).toEqual({
    text: "<p>Text</p>",
    sources: `<section class="footnotes">${OLD_LIST}</section>`
  })
})

it("keeps a post without sources whole", () => {
  const html = '<h2 id="kaynak-secimi">Kaynak Seçimi</h2><p>Text</p>'

  expect(splitSources(html)).toEqual({ text: html, sources: "" })
})
