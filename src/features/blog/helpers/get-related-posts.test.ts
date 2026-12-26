import { expect, it } from "vitest"

import { getRelatedPosts } from "@/features/blog/helpers/get-related-posts"

const post = (slug: string, ...tags: string[]) => ({ slug, tags })

it("puts the most shared tags first, then the newer post, up to three", () => {
  const current = post("current", "React", "CSS")
  const posts = [
    current,
    post("new", "CSS"),
    post("none", "HTML"),
    post("both", "CSS", "React"),
    post("old", "React"),
    post("oldest", "React")
  ]

  expect(getRelatedPosts(posts, current).map(({ slug }) => slug)).toEqual(["both", "new", "old"])
})
