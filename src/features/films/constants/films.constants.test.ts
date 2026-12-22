import { readdirSync } from "node:fs"

import { expect, it } from "vitest"

import { TITLE_GROUPS, VIDEO_GROUPS } from "@/features/films/constants/films.constants"

it("has a picture for every film, series and video and no unused one", () => {
  const ids = [
    ...TITLE_GROUPS.flatMap(({ titles }) => titles),
    ...VIDEO_GROUPS.flatMap(({ videos }) => videos)
  ].map(({ id }) => `${id}.webp`)

  expect(ids).toHaveLength(35)
  expect(readdirSync("public/media/films").sort()).toEqual(ids.sort())
})

it("starts the films and the series with one favorite", () => {
  for (const { titles } of TITLE_GROUPS) {
    expect(titles.map(({ isFavorite }) => isFavorite).lastIndexOf(true)).toBe(0)
  }
})
