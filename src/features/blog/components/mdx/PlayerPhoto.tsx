import type { GetPostImage } from "@/features/blog/components/mdx/post-image.types"
import { playerInitials, playerPhotoSlug } from "@/features/blog/helpers/player-photo"

type PlayerPhotoProps = {
  name: string
  /** The folder of the photos, each named after its player. */
  folder?: string
  getImage: GetPostImage
}

/** A player's round photo, or the initials without one. Decorative: the name stands beside it. */
export function PlayerPhoto({ name, folder, getImage }: PlayerPhotoProps) {
  const photo = folder ? getImage(`${folder}/${playerPhotoSlug(name)}.webp`) : null

  return (
    <span
      aria-hidden
      className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-secondary font-mono text-xs text-muted-foreground"
    >
      {photo ? (
        <img
          src={photo.src}
          alt=""
          width={photo.width}
          height={photo.height}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      ) : (
        playerInitials(name)
      )}
    </span>
  )
}
