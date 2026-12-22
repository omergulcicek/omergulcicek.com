import type { ComponentProps } from "react"

export function YoutubeIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 28 20" fill="none" aria-hidden {...props}>
      <path
        fill="#FF0000"
        d="M27.41 3.12A3.51 3.51 0 0 0 24.93.64C22.75.06 14 .06 14 .06s-8.75 0-10.93.58A3.51 3.51 0 0 0 .59 3.12C0 5.3 0 9.87 0 9.87s0 4.57.59 6.75a3.51 3.51 0 0 0 2.48 2.48c2.18.58 10.93.58 10.93.58s8.75 0 10.93-.58a3.51 3.51 0 0 0 2.48-2.48C28 14.44 28 9.87 28 9.87s0-4.57-.59-6.75Z"
      />
      <path fill="#fff" d="m11.2 14.07 7.27-4.2-7.27-4.2v8.4Z" />
    </svg>
  )
}
