import { useEffect, useRef } from 'react'

/**
 * Calls `onTick(dtSeconds)` every animation frame while `playing` is true.
 * The latest callback is always used, so it may close over fresh state.
 */
export function usePlayLoop(playing: boolean, onTick: (dt: number) => void) {
  const tickRef = useRef(onTick)
  useEffect(() => {
    tickRef.current = onTick
  })

  useEffect(() => {
    if (!playing) return
    let frame = 0
    let last = performance.now()
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      tickRef.current(dt)
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [playing])
}
