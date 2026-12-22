import { cn } from "cn"

import image from "@/assets/uses-zustand.svg"

/** svgl has no Zustand logo; this is the bear from the project's own artwork. */
export function ZustandIcon({ className }: { className?: string }) {
  return (
    <img src={image} alt="" width={128} height={128} className={cn("object-contain", className)} />
  )
}
