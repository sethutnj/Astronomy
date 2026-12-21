import { useCallback, useEffect, useState } from 'react'
import { useWide } from './useWide'

const KEY = 'astro.room'
const read = () => {
  try {
    return localStorage.getItem(KEY) === 'bright'
  } catch {
    return false
  }
}

/**
 * Bright-room mode: a light page with dark text, which stays readable when a classroom cannot be darkened.
 * `allowed` is false on a page that is itself a night scene. Pictures keep their dark sky (see `[data-room]` in index.css). Used by pages that call this, on wide screens.
 */
export function useBrightRoom(allowed = true) {
  const wide = useWide()
  const [bright, setBright] = useState(read)
  const on = bright && wide && allowed
  useEffect(() => {
    if (!on) return
    document.documentElement.dataset.room = 'bright'
    return () => {
      delete document.documentElement.dataset.room
    }
  }, [on])
  const toggle = useCallback(() => {
    if (!allowed) return
    setBright((b) => {
      try {
        localStorage.setItem(KEY, b ? 'dark' : 'bright')
      } catch {
        /* storage unavailable: keep in memory only */
      }
      return !b
    })
  }, [allowed])
  return { bright: on, toggle }
}
