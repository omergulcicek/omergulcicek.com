import { EmphasizedText } from "@/components/shared/EmphasizedText"

type PageHeaderProps = {
  /** The id the page's section points to with `aria-labelledby`. */
  id: string
  title: string
  /** Its `*emphasized*` parts are highlighted. */
  description?: string
}

/** The title of a page, with an optional short introduction below it. */
export function PageHeader({ id, title, description }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-3">
      <h1 id={id} className="text-2xl font-medium tracking-tighter text-balance">
        {title}
      </h1>
      {description && (
        <p className="max-w-[35rem] leading-relaxed text-balance text-muted-foreground">
          <EmphasizedText message={description} />
        </p>
      )}
    </header>
  )
}
