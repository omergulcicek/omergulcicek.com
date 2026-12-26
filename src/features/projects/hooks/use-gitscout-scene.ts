import { useEffect, useRef } from "react"

import { lerp } from "@/helpers/easing"

import { CARD_DIGITS } from "@/features/projects/constants/card-digits.constants"
import { TIER_COLORS } from "@/features/projects/constants/gitscout-card.constants"
import { drawPixels } from "@/features/projects/helpers/gitscout-pixels"
import { skylineAt } from "@/features/projects/helpers/gitscout-skyline"
import {
  cardAt,
  mascotAt,
  mascotIdleAt,
  rivalAt,
  SCENE,
  searchAt,
  stairsAt,
  wordsAt
} from "@/features/projects/helpers/gitscout-timeline"

const MAX_PIXEL_RATIO = 2
/** Leaving the last frame: the picture fades out, goes back to the start and fades in again. */
const FADE_MS = 280
/** The mascot alone needs only half of the frames while nothing else plays. */
const CALM_FRAME_MS = 30

/** How far down the card the new tier begins, in percent: from below the card to above it. */
const wipeEdge = (progress: number) => lerp(108, -8, progress)
/** Between the edge of its own wipe and the edge of the next tier's: no tier shines through another. */
const tierClip = (own: number, next: number) => {
  const [top, bottom] = [wipeEdge(own), wipeEdge(next)]
  return `polygon(0 ${top + 5}%, 100% ${top - 5}%, 100% ${bottom - 5}%, 0 ${bottom + 5}%)`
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

  useEffect(() => {
    const scene = sceneRef.current
    const canvas = scene?.querySelector("canvas")
    const context = canvas?.getContext("2d")
    if (!scene || !canvas || !context) return

    const part = (name: string) =>
      scene.querySelectorAll<HTMLElement | SVGElement>(`[data-part="${name}"]`)
    const [card] = part("card")
    const [bronze] = part("bronze")
    const [silver] = part("silver")
    const [gold] = part("gold")
    const [wipe] = part("wipe")
    const [sheen] = part("sheen")
    const [search] = part("search")
    const [rival] = part("rival")
    const [hero] = part("hero")
    const [lids] = part("lids")
    const [build] = part("build")
    const [duel] = part("duel")
    const [versus] = part("versus")
    const [numbers] = part("numbers")
    const reliefs = part("relief")
    const grounds = part("ground")
    const edges = part("edges")
    const mascots = part("mascot")
    const ratingDigits = part("rating")
    const statDigits = part("stat")
    const steps = part("step")

    /** @param waited Seconds the mascot has had nothing to do. */
    const drawMascot = (time: number, waited: number) => {
      const { x, y, squash } = mascotAt(time)
      const { lift, isBlinking } = mascotIdleAt(waited)
      if (hero) {
        hero.style.transform = `translate(${x}em, ${-y - lift}em) scale(${1 + squash * 0.6}, ${1 - squash})`
      }
      if (lids) lids.style.opacity = isBlinking ? "1" : "0"
    }

    let drawnSkyline = -1
    const drawSkyline = (grown: number) => {
      if (grown === drawnSkyline) return
      drawnSkyline = grown
      const skyline = skylineAt(grown)
      reliefs.forEach((path) => path.setAttribute("d", skyline.relief))
      grounds.forEach((path) => path.setAttribute("d", skyline.ground))
      edges.forEach((path) => path.setAttribute("d", skyline.edges))
      mascots.forEach((group) =>
        group.setAttribute("transform", `translate(0 ${skyline.mascotDrop})`)
      )
    }

    const draw = (time: number, waited = 0) => {
      timeRef.current = time
      const state = cardAt(time)
      const bar = searchAt(time)
      const words = wordsAt(time)

      drawPixels({ context, width: canvas.width, height: canvas.height }, time)
      drawMascot(time, waited)
      if (card) {
        card.style.opacity = `${state.opacity}`
        card.style.transform = `translate(${state.x}em, ${state.y}em) rotateX(${state.rotateX}deg) rotateY(${state.rotateY}deg) scale(${state.scale})`
      }
      drawSkyline(state.grown)
      if (bronze) bronze.style.clipPath = tierClip(1, state.silverWipe)
      if (silver) silver.style.clipPath = tierClip(state.silverWipe, state.goldWipe)
      if (gold) gold.style.clipPath = tierClip(state.goldWipe, 0)
      if (numbers) numbers.style.fill = TIER_COLORS[state.tier].ink
      if (wipe) {
        // One bright line serves both changes: the gold one starts after the silver one is over.
        const progress = state.goldWipe > 0 ? state.goldWipe : state.silverWipe
        wipe.style.top = `${wipeEdge(progress)}%`
        wipe.style.opacity = progress > 0 && progress < 1 ? "1" : "0"
      }
      if (sheen) sheen.style.transform = `translateX(${lerp(-100, 100, state.glare)}%)`
      if (rival) {
        const { x, y, scale, rotate } = rivalAt(time)
        rival.style.opacity = time > SCENE.duel ? "1" : "0"
        rival.style.transform = `translate(${x}em, ${y}em) rotate(${rotate}deg) scale(${scale})`
      }
      if (search) {
        search.style.opacity = `${bar.opacity}`
        search.style.transform = `translateY(${-bar.lift}em)`
      }
      if (build) build.style.opacity = `${words.build}`
      if (duel) {
        duel.style.opacity = `${words.duel}`
        duel.style.transform = `translateY(${(1 - words.duel) * 0.4}em)`
      }
      if (versus) {
        versus.style.opacity = `${words.versus}`
        versus.style.transform = `scale(${words.versusScale})`
      }

      const rating = `${state.rating}`
      ratingDigits.forEach((digit, index) =>
        digit.setAttribute("d", CARD_DIGITS[Number(rating[index] ?? NaN)] ?? "")
      )
      statDigits.forEach((digit, index) => {
        const stat = `${state.stats[Math.floor(index / 2)]}`.padStart(2, "0")
        digit.setAttribute("d", CARD_DIGITS[Number(stat[index % 2])] ?? "")
      })
      const risen = stairsAt(time)
      steps.forEach((step, index) => {
        step.style.transform = `translateY(${(1 - (risen[index] ?? 0)) * 101}%)`
        step.dataset.lit = `${step.dataset.tier === state.tier && time > SCENE.card}`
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
    /** Before the scene and after it only the mascot moves. */
    const idle = (since: number) => (now: number) => {
      if (isCalmFrameDue(now)) drawMascot(timeRef.current, Math.max(0, now - since) / 1000)
      frame = requestAnimationFrame(idle(since))
    }
    const play = (started: number) => (now: number) => {
      const time = Math.min(Math.max(0, now - started) / 1000, SCENE.end)
      draw(time)
      if (time < SCENE.end) frame = requestAnimationFrame(play(started))
      else if (visible) frame = requestAnimationFrame(idle(now))
    }
    const rewind = (started: number) => (now: number) => {
      const progress = Math.max(0, now - started) / FADE_MS
      if (progress >= 1 && timeRef.current > 0) draw(0)
      scene.style.opacity = `${Math.min(1, Math.abs(1 - progress))}`
      frame = requestAnimationFrame(progress < 2 ? rewind(started) : idle(now))
    }

    const start = () => {
      cancelAnimationFrame(frame)
      scene.style.opacity = "1"
      const now = performance.now()
      if (reducedMotion.matches) draw(SCENE.end)
      else if (playing) frame = requestAnimationFrame(play(now))
      else if (timeRef.current > 0) frame = requestAnimationFrame(rewind(now))
      else if (visible) frame = requestAnimationFrame(idle(now))
      else draw(0)
    }

    // Off screen there is nothing to see, so the mascot stands still. A running play is left alone.
    const view = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false
      if (!playing && timeRef.current === 0) start()
      if (playing && timeRef.current === SCENE.end && !reducedMotion.matches) {
        cancelAnimationFrame(frame)
        if (visible) frame = requestAnimationFrame(idle(performance.now()))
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
