import { useLayoutEffect, useRef, type ReactNode } from 'react'

/** Narrowest layout tried, as a share of the space. Below this the picture is shrunk as a whole instead. */
const NARROWEST = 0.45
/** Layout widths tried for pictures made mostly of text and lists, as multiples of the space. */
const WIDER = [1, 1.12, 1.25, 1.4, 1.6]

/**
 * Makes a picture as large as its space allows. Pictures keep their shape as they widen, so this finds
 * the widest layout that is not too tall. A picture marked `data-fill` simply takes all the space, and one
 * marked `data-whole` (text and lists, which break if squeezed) is laid out wide and shrunk as a whole.
 */
export function StageFit({ children }: { children: ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner) return
    const measure = () => {
      const W = outer.clientWidth
      const H = outer.clientHeight
      if (!W || !H) return
      const fill = inner.querySelector<HTMLElement>(':scope > [data-fill]')
      if (fill) {
        inner.style.width = `${W}px`
        fill.style.height = `${H}px`
        return
      }
      const heightAt = (width: number) => {
        inner.style.width = `${width}px`
        return inner.offsetHeight
      }
      let scale = 1
      if (inner.querySelector(':scope > [data-whole]')) {
        const fits = WIDER.map((k) => ({ k, scale: Math.min(1 / k, H / heightAt(W * k)) }))
        const best = fits.reduce((a, b) => (b.scale > a.scale + 0.01 ? b : a))
        heightAt(W * best.k)
        scale = Math.min(1, best.scale)
      } else if (heightAt(W) > H) {
        let [low, high] = [Math.round(W * NARROWEST), W]
        const short = heightAt(low)
        if (short > H) scale = H / short
        else {
          while (high - low > 2) {
            const middle = Math.round((low + high) / 2)
            if (heightAt(middle) > H) high = middle
            else low = middle
          }
          heightAt(low)
        }
      }
      inner.style.transform = scale < 1 ? `scale(${scale})` : ''
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(outer)
    ro.observe(inner)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={outerRef} className="flex h-full min-h-0 w-full items-center justify-center">
      <div ref={innerRef} className="stage-picture shrink-0">{children}</div>
    </div>
  )
}
