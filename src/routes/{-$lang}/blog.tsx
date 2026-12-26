import { createFileRoute } from "@tanstack/react-router"

import { MAIN_CONTENT_ID } from "@/constants/site-nav.constants"
import { SITE_PAGES } from "@/constants/site-pages.constants"
import { pageHead } from "@/config/seo.config"

import { Pending } from "@/components/shared/Pending"
import { postsQueryOptions } from "@/features/blog/api/post.queries"
import { AllPosts } from "@/features/blog/components/AllPosts"
import { BlogStrip } from "@/features/blog/components/BlogStrip"
import { POST_THUMBNAILS } from "@/features/blog/constants/post-thumbnails.constants"
import { postsSearchSchema } from "@/features/blog/schemas/post.schema"
import { getLocale } from "@/paraglide/runtime.js"

export const Route = createFileRoute("/{-$lang}/blog")({
  validateSearch: postsSearchSchema,
  loader: ({ context }) =>
    context.queryClient.query({ ...postsQueryOptions("blog", getLocale()), staleTime: "static" }),
  head: () => pageHead(SITE_PAGES.blog),
  pendingComponent: Pending,
  component: Blog
})

function Blog() {
  return (
    <main
      id={MAIN_CONTENT_ID}
      className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-20 px-4 py-12 sm:gap-24 sm:px-6 md:px-0"
    >
      <AllPosts category="blog" thumbnails={POST_THUMBNAILS} strip={<BlogStrip />} />
    </main>
  )
}
