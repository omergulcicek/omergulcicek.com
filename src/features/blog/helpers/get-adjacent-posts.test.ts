import { expect, it } from "vitest"

import { getAdjacentPosts } from "@/features/blog/helpers/get-adjacent-posts"

const [newest, middle, oldest] = [{ slug: "c" }, { slug: "b" }, { slug: "a" }]
const posts = [newest, middle, oldest]

it("finds the older and the newer post, and none past the ends or for a draft", () => {
  expect(getAdjacentPosts(posts, "b")).toEqual({ previous: oldest, next: newest })
  expect(getAdjacentPosts(posts, "c")).toEqual({ previous: middle, next: null })
  expect(getAdjacentPosts(posts, "a")).toEqual({ previous: null, next: middle })
  expect(getAdjacentPosts(posts, "draft")).toEqual({ previous: null, next: null })
})
