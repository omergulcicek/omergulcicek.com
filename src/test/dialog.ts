import { vi } from "vitest"

/**
 * jsdom has no modal dialogs. Reduced motion skips the animations, which it lacks too; undo it with
 * `vi.unstubAllGlobals()`.
 */
export function stubDialog() {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function () {
    this.open = false
  }
  vi.stubGlobal("matchMedia", () => ({ matches: true }))
}
