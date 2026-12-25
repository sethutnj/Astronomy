/**
 * Makes casual copying harder: no right-click menu, copying, dragging pictures out, saving or printing.
 * This only discourages. Anything a browser can show can still be captured by someone determined.
 * Typing fields keep their normal menu and shortcuts, and so do the club's contact links.
 */
const isAllowed = (target: EventTarget | null) => target instanceof Element && target.closest('input, textarea, a[href^="tel:"], a[href^="https:"]') !== null

export function protectContent() {
  for (const type of ['contextmenu', 'copy', 'cut', 'dragstart'] as const) {
    document.addEventListener(type, (e) => {
      if (!isAllowed(e.target)) e.preventDefault()
    })
  }
  // Save, print and view source
  window.addEventListener(
    'keydown',
    (e) => {
      if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'u'].includes(e.key.toLowerCase())) e.preventDefault()
    },
    { capture: true },
  )
}

/** True when another website is showing this one inside its own page. */
export const isFramed = () => window.self !== window.top
