import { useEffect, useRef } from "react"

import { lerp } from "@/helpers/easing"

import { RATING_DIGITS, STAT_DIGITS } from "@/features/projects/constants/card-digits.constants"
import { drawField } from "@/features/projects/helpers/gitscout-field"
import { cardAt, SCENE, searchAt } from "@/features/projects/helpers/gitscout-timeline"

const MAX_PIXEL_RATIO = 2
/** Leaving the last frame: the picture fades out, goes back to the start and fades in again. */
const FADE_MS = 280
/** The bars alone move slowly, so half of the frames are enough while nothing else plays. */
const CALM_FRAME_MS = 30

/** How far down the card the new tier begins, in percent: from below the card to above it. */
const wipeEdge = (progress: number) => lerp(108, -8, progress)
const wipeClip = (progress: number) => {
  const edge = wipeEdge(progress)
  return `polygon(0 ${edge + 5}%, 100% ${edge - 5}%, 100% 100%, 0 100%)`
}

/**
 * Plays the Gitscout cover. The scene is a function of time, so every frame is drawn straight from the
 * clock into the elements marked with `data-part`, without rendering React.
 *
 * @param playing Turning it on plays the scene once and stays on the last frame; turning it off rewinds.
 */
export function useGitscoutScene(playing: boolean) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const timeRef = useRef(0)
  /** When the field was first shown. Kept across plays, so its bars never start over. */
  const shownRef = useRef<number>(null)

  useEffect(() => {
    const scene = sceneRef.current
    const canvas = scene?.querySelector("canvas")
    const context = canvas?.getContext("2d")
    if (!scene || !canvas || !context) return

    const part = (name: string) =>
      scene.querySelectorAll<HTMLElement | SVGElement>(`[data-part="${name}"]`)
    const [card] = part("card")
    const [silver] = part("silver")
    const [gold] = part("gold")
    const [wipe] = part("wipe")
    const [sheen] = part("sheen")
    const [search] = part("search")
    const [submit] = part("submit")
    const ratingDigits = part("rating")
    const statDigits = part("stat")
    const tierLabels = part("tier")

    const shown = (shownRef.current ??= performance.now())

    const drawBars = (time: number, now: number) =>
      drawField({ context, width: canvas.width, height: canvas.height }, time, (now - shown) / 1000)

    const draw = (time: number, now = performance.now()) => {
      timeRef.current = time
      const state = cardAt(time)
      const { press, leave } = searchAt(time)

      drawBars(time, now)
      // The tiles build the card in front of it; the finished card stands in front of the field.
      canvas.style.zIndex = time > SCENE.card + 0.45 ? "0" : "2"

      scene.dataset.tier = state.tier
      if (card) {
        card.style.opacity = `${state.opacity}`
        card.style.transform = `rotateX(${state.rotateX}deg) rotateY(${state.rotateY}deg) scale(${state.scale})`
      }
      if (silver) silver.style.clipPath = wipeClip(state.silverWipe)
      if (gold) gold.style.clipPath = wipeClip(state.goldWipe)
      if (wipe) {
        // One bright line serves both changes: the gold one starts after the silver one is over.
        const progress = state.goldWipe > 0 ? state.goldWipe : state.silverWipe
        wipe.style.top = `${wipeEdge(progress)}%`
        wipe.style.opacity = progress > 0 && progress < 1 ? "1" : "0"
      }
      if (sheen) sheen.style.transform = `translateX(${lerp(-100, 100, state.glare)}%)`
      if (search) {
        search.style.opacity = `${1 - leave}`
        search.style.transform = `translateY(${leave * -1.5}em) scale(${1 - press * 0.03})`
      }
      if (submit) submit.style.scale = `${1 - press * 0.12}`

      const rating = `${state.rating}`
      ratingDigits.forEach((digit, index) =>
        digit.setAttribute("d", RATING_DIGITS[Number(rating[index] ?? NaN)] ?? "")
      )
      statDigits.forEach((digit, index) => {
        const stat = `${state.stats[Math.floor(index / 2)]}`.padStart(2, "0")
        digit.setAttribute("d", STAT_DIGITS[Number(stat[index % 2])] ?? "")
      })
      tierLabels.forEach((label) => {
        const current = label.dataset.tier === state.tier && time > SCENE.card
        const side = label.dataset.side === "start" ? -1 : 1
        label.style.opacity = current ? `${state.tierProgress}` : "0"
        label.style.transform = `translateX(${(1 - state.tierProgress) * side * -1.2}em)`
      })
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let calmFrameAt = 0
    let visible = false

    const isCalmFrameDue = (now: number) => {
      if (now - calmFrameAt < CALM_FRAME_MS) return false
      calmFrameAt = now
      return true
    }
    /** Some bars move up and down while the scene waits for its turn. */
    const idle = (now: number) => {
      if (isCalmFrameDue(now)) draw(0, now)
      frame = requestAnimationFrame(idle)
    }
    /** The finished card stays as it is; only the bars under it are painted again. */
    const rest = (now: number) => {
      if (isCalmFrameDue(now)) drawBars(SCENE.end, now)
      frame = requestAnimationFrame(rest)
    }
    const play = (started: number) => (now: number) => {
      const time = Math.min(Math.max(0, now - started) / 1000, SCENE.end)
      draw(time, now)
      if (time < SCENE.end) frame = requestAnimationFrame(play(started))
      else if (visible) frame = requestAnimationFrame(rest)
    }
    const rewind = (started: number) => (now: number) => {
      const progress = Math.max(0, now - started) / FADE_MS
      if (progress >= 1) draw(0, now)
      else drawBars(timeRef.current, now)
      scene.style.opacity = `${Math.min(1, Math.abs(1 - progress))}`
      frame = requestAnimationFrame(progress < 2 ? rewind(started) : idle)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      scene.style.opacity = "1"
      const now = performance.now()
      if (reducedMotion.matches) draw(SCENE.end)
      else if (playing) frame = requestAnimationFrame(play(now))
      else if (timeRef.current > 0) frame = requestAnimationFrame(rewind(now))
      else if (visible) frame = requestAnimationFrame(idle)
      else draw(0)
    }

    // Off screen there is nothing to see, so the bars stand still. A running play is left alone.
    const view = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false
      if (!playing && timeRef.current === 0) start()
      if (playing && timeRef.current === SCENE.end && !reducedMotion.matches) {
        cancelAnimationFrame(frame)
        if (visible) frame = requestAnimationFrame(rest)
      }
    })
    view.observe(scene)

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO)
      canvas.width = Math.round(canvas.clientWidth * ratio)
      canvas.height = Math.round(canvas.clientHeight * ratio)
      draw(timeRef.current)
    })
    resize.observe(canvas)
    reducedMotion.addEventListener("change", start)
    start()

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      view.disconnect()
      reducedMotion.removeEventListener("change", start)
    }
  }, [playing])

  return sceneRef
}
