import type { ComponentProps } from "react"

/** Takvim's logo, a desk planner with four marked days. */
export function TakvimIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden {...props}>
      <rect y="6" width="30" height="26" rx="5" fill="#E5382B" />
      <rect y="4" width="30" height="26" rx="5" fill="#FDFCF9" />
      <rect x="4" y="10" width="6" height="6" rx="1.6" fill="#3A3F96" />
      <rect x="14" y="12" width="2" height="2" fill="#2B2523" />
      <rect x="20" y="10" width="6" height="6" rx="1.6" fill="#F7A428" />
      <rect x="6" y="20" width="2" height="2" fill="#2B2523" />
      <rect x="12" y="18" width="6" height="6" rx="1.6" fill="#8F7052" />
      <rect x="20" y="18" width="6" height="6" rx="1.6" fill="#DC2626" />
      <rect x="6" width="2" height="8" rx="1" fill="#8E949C" />
      <rect x="14" width="2" height="8" rx="1" fill="#8E949C" />
      <rect x="22" width="2" height="8" rx="1" fill="#8E949C" />
    </svg>
  )
}
