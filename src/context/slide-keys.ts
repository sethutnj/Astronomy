import { createContext, useContext, useEffect, useRef } from 'react'

/**
 * Lets the current slide take the presenter's "next" key (clicker →, Space, Page Down)
 * for itself, e.g. a quiz steps through its own questions before the deck moves on.
 * `next` returns true when the slide used the key.
 */
export type SlideKeys = { next?: () => boolean }

export const SlideKeysContext = createContext<{ current: SlideKeys }>({ current: {} })

/** Registers `next` as the slide's handler for as long as the calling component is mounted. */
export function useSlideNext(next: () => boolean) {
  const keysRef = useContext(SlideKeysContext)
  const latest = useRef(next)
  useEffect(() => {
    latest.current = next
  })
  useEffect(() => {
    const handler: SlideKeys = { next: () => latest.current() }
    keysRef.current = handler
    return () => {
      if (keysRef.current === handler) keysRef.current = {}
    }
  }, [keysRef])
}
