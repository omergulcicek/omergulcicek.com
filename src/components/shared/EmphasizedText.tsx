import { splitEmphasis } from "@/helpers/split-emphasis"

type EmphasizedTextProps = {
  /** A message whose `*emphasized*` parts stand out from the muted text around them. */
  message: string
}

export function EmphasizedText({ message }: EmphasizedTextProps) {
  return splitEmphasis(message).map(({ text, emphasized }) =>
    emphasized ? (
      <span key={text} className="text-foreground">
        {text}
      </span>
    ) : (
      text
    )
  )
}
