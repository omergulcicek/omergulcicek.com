import { Portre } from "portre/react"

/** Ready-made portraits of Portre, by their public ids. Neighbors have different backgrounds. */
const PEOPLE = [
  "einstein",
  "frida-kahlo",
  "bob-marley",
  "van-gogh",
  "baris-manco",
  "mona-lisa",
  "freddie-mercury",
  "picasso",
  "tesla",
  "michael-jackson"
] as const

/** `<PortrePeople>`: ten ready-made portraits, all live, each with its id. */
export function PortrePeopleDemo() {
  return (
    <ul className="grid grid-cols-5 gap-x-1 gap-y-6 sm:gap-x-4 sm:gap-y-8">
      {PEOPLE.map((id) => (
        <li key={id} className="flex min-w-0 flex-col items-center gap-2 sm:gap-3">
          {/* The avatar has a fixed size of its own, so a phone scales it down. */}
          <span className="max-sm:[zoom:0.55]">
            <Portre id={id} size={96} />
          </span>
          <code className="text-center font-mono text-[0.6875rem] leading-snug text-muted-foreground sm:text-xs">
            {id}
          </code>
        </li>
      ))}
    </ul>
  )
}
