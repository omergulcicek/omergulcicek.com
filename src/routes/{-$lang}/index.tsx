import { createFileRoute } from "@tanstack/react-router"

import { MAIN_CONTENT_ID } from "@/constants/site-nav.constants"
import { SITE_PAGES } from "@/constants/site-pages.constants"
import { pageHead } from "@/config/seo.config"

import { Pending } from "@/components/shared/Pending"
import { homePostsQueryOptions } from "@/features/blog/api/post.queries"
import { HomePosts } from "@/features/blog/components/HomePosts"
import { ClosingNote } from "@/features/profile/components/ClosingNote"
import { ProfileIntro } from "@/features/profile/components/ProfileIntro"
import { FeaturedProjects } from "@/features/projects/components/FeaturedProjects"
import { getLocale } from "@/paraglide/runtime.js"

export const Route = createFileRoute("/{-$lang}/")({
  loader: ({ context }) =>
    context.queryClient.query({ ...homePostsQueryOptions(getLocale()), staleTime: "static" }),
  head: () => pageHead(SITE_PAGES.home),
  pendingComponent: Pending,
  component: Home
})

function Home() {
  return (
    <main
      id={MAIN_CONTENT_ID}
      className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-20 px-4 py-12 sm:gap-24 sm:px-6 md:px-0"
    >
      <ProfileIntro />
      <FeaturedProjects />
      <HomePosts />
      <ClosingNote />
    </main>
  )
}
