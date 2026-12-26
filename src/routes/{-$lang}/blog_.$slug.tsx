import { createFileRoute, notFound, redirect } from "@tanstack/react-router"

import { MAIN_CONTENT_ID } from "@/constants/site-nav.constants"

import { NotFound } from "@/components/shared/NotFound"
import { Pending } from "@/components/shared/Pending"
import { postQueryOptions } from "@/features/blog/api/post.queries"
import { PostArticle } from "@/features/blog/components/post/PostArticle"
import { POST_THUMBNAILS } from "@/features/blog/constants/post-thumbnails.constants"
import { getPostHead } from "@/features/blog/helpers/post-head"
import { resolvePostSlug } from "@/features/blog/helpers/resolve-post-slug"
import { baseLocale } from "@/paraglide/runtime.js"

export const Route = createFileRoute("/{-$lang}/blog_/$slug")({
  beforeLoad: ({ params }) => {
    const address = resolvePostSlug(params.slug)
    if (address.kind === "not-found") throw notFound()
    if (address.kind === "moved") {
      throw redirect({
        to: "/{-$lang}/blog/$slug",
        params: { ...params, slug: address.slug },
        statusCode: 301
      })
    }
  },
  loader: async ({ context, params }) => {
    const post = await context.queryClient.query({
      ...postQueryOptions("blog", params.slug),
      staleTime: "static"
    })
    // A translated post read under the other language's prefix moves to its translation, so the
    // language switch lands on the same post.
    if (post.translationSlug && post.locale !== (params.lang ?? baseLocale)) {
      throw redirect({
        to: "/{-$lang}/blog/$slug",
        params: { ...params, slug: post.translationSlug },
        statusCode: 301
      })
    }

    return post
  },
  head: ({ loaderData }) => (loaderData ? getPostHead(loaderData) : {}),
  pendingComponent: Pending,
  notFoundComponent: () => <NotFound />,
  component: BlogPost
})

function BlogPost() {
  const { slug } = Route.useParams()

  return (
    <main
      id={MAIN_CONTENT_ID}
      className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-16 px-4 py-12 sm:px-6 md:px-0"
    >
      {/* The key starts every post fresh: its demos, its viewer, its open outline. */}
      <PostArticle key={slug} category="blog" slug={slug} thumbnails={POST_THUMBNAILS} />
    </main>
  )
}
