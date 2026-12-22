type CountedHeadingProps = {
  /** The id the section points to with `aria-labelledby`. */
  id: string
  title: string
  count: string
}

/** A group's title with how many items it has, as in the year groups of the blog. */
export function CountedHeading({ id, title, count }: CountedHeadingProps) {
  return (
    <div className="flex items-baseline gap-2">
      <h2 id={id} className="font-medium text-balance">
        {title}
      </h2>
      <span aria-hidden className="size-0.75 self-center rounded-full bg-muted-foreground" />
      <span className="shrink-0 font-mono text-mono-sm text-muted-foreground">{count}</span>
    </div>
  )
}
