import { useState } from "react"

import { PauseIcon, PlayIcon } from "lucide-react"

import { siteConfig } from "@/config/site.config"

import { useOffscreen } from "@/hooks/use-offscreen"

import { LogoShape } from "@/components/shared/LogoShape"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"
import type { Locale } from "@/paraglide/runtime.js"

type LogoStoryProps = {
  /** Posts pass their own, since they are rendered outside a request. */
  locale?: Locale
}

/**
 * The logo coming together part by part, in an endless loop: the dot, the brackets, the rose and
 * the frame. It is all CSS (`logo.css`), and with reduced motion only the finished logo is there.
 */
export function LogoStory({ locale = getLocale() }: LogoStoryProps) {
  const [paused, setPaused] = useState(false)
  const { ref, offscreen } = useOffscreen<HTMLDivElement>()
  const Icon = paused ? PlayIcon : PauseIcon
  const steps = [
    m.brand_dot_title({}, { locale }),
    m.brand_code_title({}, { locale }),
    m.brand_rose_title({}, { locale }),
    m.brand_frame_title({}, { locale })
  ]

  return (
    <div
      ref={ref}
      data-paused={paused || offscreen}
      className="logo-story relative flex aspect-square flex-col items-center justify-center gap-6 overflow-hidden rounded-xl sm:aspect-[16/10]"
    >
      <svg
        role="img"
        aria-label={m.brand_logo_label({}, { locale })}
        viewBox="-92 -92 184 184"
        className="w-3/5 sm:h-3/5 sm:w-auto"
      >
        <LogoShape />
      </svg>
      <div aria-hidden className="grid text-center text-xl font-medium tracking-tight sm:text-2xl">
        {steps.map((step) => (
          <span key={step} className="logo-story-step col-start-1 row-start-1">
            {step}
          </span>
        ))}
        <span className="logo-story-name col-start-1 row-start-1">{siteConfig.name}</span>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={
          paused ? m.brand_story_play({}, { locale }) : m.brand_story_pause({}, { locale })
        }
        className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full opacity-70 transition-[opacity,scale] duration-150 ease-out outline-none hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-[3px] focus-visible:ring-current active:scale-95 motion-reduce:hidden"
      >
        <Icon aria-hidden className="size-4 fill-current" />
      </button>
    </div>
  )
}
