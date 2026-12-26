import { readdirSync } from "node:fs"

import { expect, it } from "vitest"

import { BOOKMARK_GROUPS } from "@/features/bookmarks/constants/bookmarks.constants"

it("has a picture for every bookmark and no unused one", () => {
  const files = BOOKMARK_GROUPS.flatMap(({ bookmarks }) => bookmarks).map(({ id }) => `${id}.webp`)

  expect(files).toHaveLength(113)
  expect(readdirSync("public/media/bookmarks").sort()).toEqual(files.sort())
})
