import { PostStrip } from "@/features/blog/components/PostStrip"
import { BLOG_STRIP_ITEMS } from "@/features/blog/constants/blog-strip.constants"

/**
 * A line being written with the blog's subjects instead of words. They wait as outlines, and the
 * caret finishes the ones it passes.
 */
export function BlogStrip() {
  const items = BLOG_STRIP_ITEMS.map(({ name, drawing }) => (
    <svg key={name} viewBox="0 0 84 60">
      {drawing}
    </svg>
  ))

  return (
    <PostStrip className="blog-strip">
      <div className="line">
        <div className="items draft">{items}</div>
        <div className="items finished">{items}</div>
        <div className="caret" />
      </div>
    </PostStrip>
  )
}
