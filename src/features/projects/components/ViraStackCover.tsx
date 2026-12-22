import { ViraStackIcon } from "@/components/shared/icons/virastack"
import { VIRASTACK_PRODUCTS } from "@/features/projects/constants/virastack-products.constants"

/** Only the mark at rest; hovering the card brings its products out around it. */
export function ViraStackCover() {
  return (
    <div className="project-cover">
      <div className="project-cover-art virastack-cover">
        {VIRASTACK_PRODUCTS.map(({ name, icon: Icon, color, x, y }, level) => (
          <span
            key={name}
            className="virastack-product"
            style={{ "--level": level, "--x": `${x}em`, "--y": `${y}em` }}
          >
            <Icon className="size-[1.2em]" style={{ color }} />
            {name}
          </span>
        ))}
        <ViraStackIcon className="virastack-mark" />
      </div>
    </div>
  )
}
