import { PostStrip } from "@/features/blog/components/PostStrip"
import { NOTES_STRIP_ITEMS } from "@/features/blog/constants/notes-strip.constants"

/** The things the notes are about, side by side. Now and then one of them moves. */
export function NotesStrip() {
  return (
    <PostStrip className="notes-strip">
      <div className="items">
        {NOTES_STRIP_ITEMS.map(({ name, drawing }) => (
          <svg key={name} viewBox="0 0 56 56">
            {drawing}
          </svg>
        ))}
      </div>
    </PostStrip>
  )
}
