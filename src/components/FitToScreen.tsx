import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

/** Below this width (phones) the slide scrolls inside its area instead of shrinking to unreadable sizes. */
const MIN_FIT_WIDTH = 640
/** Layout widths tried, as multiples of the available width, when a slide is too tall. */
const WIDTH_STEPS = [1, 1.12, 1.25, 1.4, 1.6, 1.8]

/**
 * Shrinks its content (never enlarges it) so the whole slide fits the available area,
 * like a slide in presentation software. The page itself never scrolls.
 *
 * A tall slide is also laid out a little wider before shrinking, so it uses the side
 * space instead of leaving empty margins; whichever width ends up largest on screen wins.
 */
export function FitToScreen({ children, minWidth = MIN_FIT_WIDTH, centre = true }: { children: ReactNode; minWidth?: number; centre?: boolean }) {
  const outerRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(true)

  useLayoutEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner) return

    const apply = (width: number | null, scale: number, top = 0) => {
      inner.style.width = width ? `${width}px` : '100%'
      inner.style.transform = scale < 1 ? `scale(${scale})` : ''
      inner.style.marginTop = top > 0 ? `${top}px` : ''
    }

    const measure = () => {
      const W = outer.clientWidth
      const H = outer.clientHeight
      const fits = W >= minWidth
      setEnabled(fits)
      if (!fits || !H) {
        apply(null, 1)
        return
      }
      // Slides in the fixed frame already fill the screen and fit their own parts
      const framed = inner.querySelector('[data-frame]') !== null
      inner.style.height = framed ? '100%' : ''
      if (framed) {
        apply(null, 1)
        return
      }
      inner.style.marginTop = ''
      let best = { width: W, scale: 0, height: 0 }
      for (const k of WIDTH_STEPS) {
        const width = Math.round(W * k)
        inner.style.width = `${width}px`
        // offsetHeight ignores transforms, so this is the slide's natural height at this width.
        const height = inner.offsetHeight
        const scale = Math.min(1, W / width, H / Math.max(height, 1))
        if (scale > best.scale + 0.01) best = { width, scale, height }
        if (scale >= 1) break
      }
      // A side panel keeps to its column's full width: laid out wider by as much as it is shrunk
      if (!centre && best.scale < 1) best.width = Math.floor(W / best.scale)
      if (best.width !== W) inner.style.width = `${best.width}px`
      else inner.style.width = '100%'
      // Short slides sit in the vertical middle, like a centred slide.
      const top = centre && best.scale >= 1 ? (H - inner.offsetHeight) / 2 : 0
      apply(best.width === W ? null : best.width, best.scale, top)
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(outer)
    ro.observe(inner)
    return () => ro.disconnect()
  }, [minWidth, centre])

  return (
    <div ref={outerRef} className={`relative flex h-full w-full justify-center ${enabled ? 'items-start overflow-hidden' : 'overflow-y-auto'}`}>
      <div ref={innerRef} className="w-full shrink-0" style={{ transformOrigin: 'top center' }}>
        {children}
      </div>
    </div>
  )
}
