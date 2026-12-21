import type { NavigateFunction } from 'react-router-dom'

const NAME = 'topic-object'

/** Waits briefly for the new slide's picture. A timer, because the browser pauses animation frames here. */
async function pictureOf(selector: string) {
  for (let i = 0; i < 40; i++) {
    const found = document.querySelector<HTMLElement>(selector)
    if (found) return found
    await new Promise((r) => setTimeout(r, 10))
  }
  return null
}

/** Opens a slide with the clicked picture growing into the slide's own picture, where the browser can do that. */
export function openTopic(navigate: NavigateFunction, to: string, picture: HTMLElement | null) {
  if (!picture || !document.startViewTransition || !window.matchMedia('(min-width: 1024px) and (min-height: 480px)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    navigate(to)
    return
  }
  let landed: HTMLElement | null = null
  picture.style.viewTransitionName = NAME
  const move = document.startViewTransition(async () => {
    picture.style.viewTransitionName = ''
    navigate(to)
    landed = await pictureOf('main .stage')
    if (landed) landed.style.viewTransitionName = NAME
  })
  const tidy = () => {
    if (landed) landed.style.viewTransitionName = ''
  }
  move.ready.catch(() => undefined)
  move.finished.then(tidy, tidy)
}
