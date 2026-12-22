type FigureTitleProps = { title: string; description?: string }

/** The heading every chart and drawing of a post shares. */
export function FigureTitle({ title, description }: FigureTitleProps) {
  return (
    <figcaption className="flex flex-col gap-0.5 text-sm">
      <span className="font-medium text-balance">{title}</span>
      {description ? (
        <span className="text-balance text-muted-foreground">{description}</span>
      ) : null}
    </figcaption>
  )
}
