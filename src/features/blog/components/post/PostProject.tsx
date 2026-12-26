import type { ReactNode } from "react"

import { ArrowUpRightIcon, StarIcon } from "lucide-react"
import { cn } from "cn"

import { buttonVariants } from "@/components/ui/button"
import { GitscoutThumbnail } from "@/features/blog/components/GitscoutThumbnail"
import { NoteCalendarSubscribeThumbnail } from "@/features/blog/components/NoteCalendarSubscribeThumbnail"
import { PortreThumbnail } from "@/features/blog/components/PortreThumbnail"
import { PostThumbnail } from "@/features/blog/components/PostThumbnail"
import { ReadingTimeThumbnail } from "@/features/blog/components/ReadingTimeThumbnail"
import { TurkuazThumbnail } from "@/features/blog/components/TurkuazThumbnail"
import { ViraStackLogoThumbnail } from "@/features/blog/components/ViraStackLogoThumbnail"
import { POST_PROJECTS } from "@/features/blog/constants/post-projects.constants"
import type { PostProjectId } from "@/features/blog/constants/post-projects.constants"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

/** The drawing each project has in the lists. Everything from ViraStack carries its logo. */
const THUMBNAILS: Record<PostProjectId, ReactNode> = {
  academy: <ViraStackLogoThumbnail />,
  address: <ViraStackLogoThumbnail />,
  ai: <ViraStackLogoThumbnail />,
  calendar: <NoteCalendarSubscribeThumbnail />,
  gitscout: <GitscoutThumbnail />,
  mask: <ViraStackLogoThumbnail />,
  password: <ViraStackLogoThumbnail />,
  portre: <PortreThumbnail />,
  "reading-time": <ReadingTimeThumbnail />,
  start: <ViraStackLogoThumbnail />,
  turkuaz: <TurkuazThumbnail />,
  virastack: <ViraStackLogoThumbnail />
}

type PostProjectProps = { id: PostProjectId; locale: Locale }

/** The card at the end of a post about one of my projects: what it is, its site and its GitHub. */
export function PostProject({ id, locale }: PostProjectProps) {
  const { name, description, site, github } = POST_PROJECTS[id]
  const link = { target: "_blank", rel: "noreferrer" }

  return (
    <aside
      lang={locale}
      aria-label={name({}, { locale })}
      data-plays-thumbnail
      className="mt-10 flex flex-col gap-5 rounded-xl bg-card p-5 ring-1 ring-foreground/10 ring-inset sm:flex-row sm:items-center"
    >
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <PostThumbnail className="relative size-14 shrink-0 bg-background">
          {THUMBNAILS[id]}
        </PostThumbnail>
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="font-medium">{name({}, { locale })}</p>
          <p className="text-sm text-pretty text-muted-foreground">{description({}, { locale })}</p>
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        {site ? (
          <a
            {...link}
            href={site[locale]}
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "group")}
          >
            {m.post_project_site({}, { locale })}
            <ArrowUpRightIcon
              aria-hidden
              className="size-3.5 text-muted-foreground transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
          </a>
        ) : null}
        <a
          {...link}
          href={github}
          className={cn(buttonVariants({ variant: "default", size: "sm" }), "group")}
        >
          <StarIcon
            aria-hidden
            className="size-3.5 transition-[fill,color,scale] duration-200 ease-out group-hover:scale-120 group-hover:fill-star group-hover:text-star motion-reduce:transition-none"
          />
          {m.post_project_star({}, { locale })}
        </a>
      </div>
    </aside>
  )
}
