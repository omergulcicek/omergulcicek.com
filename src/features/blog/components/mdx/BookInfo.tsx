import { ReviewCard } from "@/features/blog/components/mdx/ReviewCard"
import * as m from "@/paraglide/messages.js"
import type { Locale } from "@/paraglide/runtime.js"

type BookInfoProps = {
  title: string
  bookLink?: string
  author?: string
  authorLink?: string
  translator?: string
  translatorLink?: string
  publisher?: string
  publisherLink?: string
  pages?: number
  year?: number
  myScore?: number
  isFavorite?: boolean
  locale: Locale
}

/** `<BookInfo>`: the book a post is about. */
export function BookInfo({
  title,
  bookLink,
  author,
  authorLink,
  translator,
  translatorLink,
  publisher,
  publisherLink,
  pages,
  year,
  myScore,
  isFavorite,
  locale
}: BookInfoProps) {
  const people = [
    { label: m.post_author({}, { locale }), value: author, href: authorLink },
    { label: m.post_translator({}, { locale }), value: translator, href: translatorLink },
    { label: m.post_publisher({}, { locale }), value: publisher, href: publisherLink }
  ]
  const kind = [
    m.post_book({}, { locale }),
    year,
    pages && m.post_book_pages({ count: pages.toLocaleString(locale) }, { locale })
  ]

  return (
    <ReviewCard
      title={title}
      href={bookLink}
      kind={kind.filter(Boolean).join(" · ")}
      facts={people.filter(({ value }) => value)}
      score={myScore}
      isFavorite={isFavorite}
      locale={locale}
    />
  )
}
