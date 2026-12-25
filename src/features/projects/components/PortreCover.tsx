import wallBack from "@/assets/portre-back.svg"
import wallFront from "@/assets/portre-front.svg"

import { PortreFace } from "@/features/projects/components/PortreFace"
import { PORTRE_PEOPLE } from "@/features/projects/constants/portre-people.constants"
import { usePortreScene } from "@/features/projects/hooks/use-portre-scene"
import type { ProjectCoverProps } from "@/features/projects/types/project.types"

/** The wall is a little wider than the cover. */
const WALL = { x: -273, y: -182, width: 546, height: 364 }

/** A wall of portraits that blink and look around. The big one winks, and its smile goes over the wall. */
export function PortreCover({ playing }: ProjectCoverProps) {
  const sceneRef = usePortreScene(playing)

  return (
    <div className="project-cover">
      <svg
        ref={sceneRef}
        className="project-cover-art portre-cover"
        viewBox="-240 -180 480 360"
        preserveAspectRatio="xMidYMid slice"
      >
        <image href={wallBack} {...WALL} />
        {PORTRE_PEOPLE.map((person) => (
          <PortreFace key={`${person.x} ${person.y}`} {...person} />
        ))}
        {/* Noses, glasses, hair and hats lie over the faces. */}
        <image href={wallFront} {...WALL} />
      </svg>
    </div>
  )
}
