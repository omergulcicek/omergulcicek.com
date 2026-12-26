import { PageHeader } from "@/components/shared/PageHeader"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { DeskCover } from "@/features/uses/components/DeskCover"
import { UsesItemRow } from "@/features/uses/components/UsesItemRow"
import { USES_SECTIONS } from "@/features/uses/constants/uses.constants"
import * as m from "@/paraglide/messages.js"

/** The content of the uses page: the desk, then everything on it and on its screens. */
export function AllUses() {
  return (
    <>
      <section aria-labelledby="uses-title" className="flex flex-col gap-12">
        <PageHeader id="uses-title" title={m.uses_title()} description={m.uses_description()} />
        <DeskCover />
      </section>
      {USES_SECTIONS.map(({ id, title, items }) => (
        <section key={id} aria-labelledby={`uses-${id}`} className="flex flex-col gap-6">
          <SectionHeader id={`uses-${id}`} title={title()} />
          <ul className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
            {items.map((item) => (
              <li key={item.name}>
                <UsesItemRow item={item} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
