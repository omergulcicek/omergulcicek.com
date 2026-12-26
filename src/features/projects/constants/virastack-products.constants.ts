import {
  GraduationCapIcon,
  MapPinIcon,
  RocketIcon,
  SparklesIcon,
  SquareAsteriskIcon,
  TextCursorInputIcon
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

type ViraStackProduct = {
  name: string
  icon: LucideIcon
  /** The product's color on virastack.com. */
  color: string
  /** Where the product lands around the mark, in `em` from the center. */
  x: number
  y: number
}

export const VIRASTACK_PRODUCTS: readonly ViraStackProduct[] = [
  { name: "Academy", icon: GraduationCapIcon, color: "var(--color-sky-500)", x: -7, y: -6 },
  { name: "Start", icon: RocketIcon, color: "var(--color-green-500)", x: 7, y: -6 },
  { name: "AI", icon: SparklesIcon, color: "var(--color-fuchsia-500)", x: 9.2, y: 0 },
  { name: "Mask", icon: TextCursorInputIcon, color: "var(--color-indigo-400)", x: 7, y: 6 },
  { name: "Password", icon: SquareAsteriskIcon, color: "var(--color-indigo-400)", x: -7, y: 6 },
  { name: "Address", icon: MapPinIcon, color: "var(--color-indigo-400)", x: -9.2, y: 0 }
]
