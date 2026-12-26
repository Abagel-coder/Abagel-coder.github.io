// One shared clock for all pixel animation, so everything moves in step at 8 frames a second.
export const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const listeners = new Set()
let tick = 0
let timer = null

export function onTick(listener) {
  if (still) return () => {}
  listeners.add(listener)
  if (!timer) {
    timer = setInterval(() => {
      if (document.hidden) return
      tick++
      listeners.forEach((fn) => fn(tick))
    }, 125)
  }
  return () => {
    listeners.delete(listener)
    if (!listeners.size) {
      clearInterval(timer)
      timer = null
    }
  }
}
