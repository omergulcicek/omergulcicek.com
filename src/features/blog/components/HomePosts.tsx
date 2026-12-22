import { HOME_SECTIONS } from "@/constants/site-nav.constants"

import { SectionHeader } from "@/components/shared/SectionHeader"
import { PostList } from "@/features/blog/components/PostList"
import { HOME_THUMBNAILS } from "@/features/blog/constants/home-thumbnails.constants"
import { useHomePosts } from "@/features/blog/hooks/use-home-posts"
import * as m from "@/paraglide/messages.js"

/** Five posts: the featured ones first, then the latest of the others. */
export function HomePosts() {
  const {
    data: { featured, latest }
  } = useHomePosts()

  return (
    <div id={HOME_SECTIONS.blog} className="flex flex-col gap-12">
      <section aria-labelledby="featured-posts-title">
        <SectionHeader
          id="featured-posts-title"
          title={m.blog_featured_title()}
          link={{ to: "/{-$lang}/blog", label: m.blog_all_posts() }}
        />
        <PostList posts={featured} thumbnails={HOME_THUMBNAILS} />
      </section>
      <section aria-labelledby="latest-posts-title">
        <h2 id="latest-posts-title" className="font-medium">
          {m.blog_latest_title()}
        </h2>
        <PostList posts={latest} thumbnails={HOME_THUMBNAILS} />
      </section>
    </div>
  )
}
