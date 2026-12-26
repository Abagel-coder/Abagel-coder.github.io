// Where windows open. The landing window sits beside the icons and the rest stack on the right.
export const TASKBAR = 52

export const isPhone = () => window.innerWidth <= 760

function iconsRight() {
  const icons = [...document.querySelectorAll('.apps button')]
  return Math.max(0, ...icons.map((icon) => icon.getBoundingClientRect().right)) + 22
}

export function homeWidth() {
  if (isPhone()) return 792
  return Math.max(400, Math.min(792, window.innerWidth - iconsRight() - 24, (window.innerHeight - 392) * 2.5))
}

export function placeWindow(element, isHome, index) {
  const width = element.offsetWidth
  const height = element.offsetHeight
  const screenW = window.innerWidth
  const screenH = window.innerHeight - TASKBAR
  if (isPhone()) return { x: 12, y: 14 }
  let x
  let y
  if (isHome) {
    x = Math.max(iconsRight(), (screenW - width) / 2 + 40)
    y = Math.max(16, (screenH - height) / 2)
  } else {
    x = Math.max(12, screenW - width - 40 - (index % 4) * 34)
    y = 36 + (index % 5) * 30
    if (y + height > screenH - 12) y = Math.max(14, screenH - height - 14)
  }
  return { x: Math.floor(x / 4) * 4, y: Math.floor(y / 4) * 4 }
}
