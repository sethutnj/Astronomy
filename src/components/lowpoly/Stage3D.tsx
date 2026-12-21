import { Suspense, lazy, useState, type ComponentProps, type ReactNode } from 'react'
import { ErrorBoundary } from '../ErrorBoundary'
import type { Item, ViewBox } from './items'

const Scene = lazy(() => import('./Scene'))

type Props = {
  viewBox: ViewBox
  /** What the picture shows, for screen readers. */
  label: string
  items: Item[]
  /** How far above the picture's centre the viewer's eye is: more shows more of the ground. */
  lift?: number
  /** CSS background behind the 3D objects. */
  sky?: string
  /** Tallest the picture may be, in percent of the window height. */
  maxVh?: number
  className?: string
  /** SVG drawn behind the 3D objects: orbits, shadows, panels. */
  under?: ReactNode
  /** Extra attributes for the top SVG, e.g. pointer handlers. */
  svgProps?: ComponentProps<'svg'>
  /**
   * SVG drawn on top: labels, lines and click areas. `flat` is true until the 3D view is
   * running (or if this computer cannot show it); draw the simple 2D objects then.
   */
  children?: (flat: boolean) => ReactNode
}

/** A low-poly 3D picture that lines up exactly with SVG layers of labels and lines. */
export function Stage3D({ viewBox, label, items, lift = 0, sky, maxVh, className = '', under, svgProps, children }: Props) {
  const [ready, setReady] = useState(false)
  const box = viewBox.join(' ')
  const ratio = viewBox[2] / viewBox[3]
  return (
    <div className={`overflow-hidden ${className}`} style={{ background: sky }}>
      <div data-view={ready ? '3d' : 'flat'} className="relative mx-auto" style={{ aspectRatio: ratio, width: maxVh ? `max(var(--stage-width, 0px), min(100%, ${maxVh * ratio}vh))` : '100%' }}>
        {under && <svg viewBox={box} className="absolute inset-0 h-full w-full" aria-hidden="true">{under}</svg>}
        {/* The canvas is pinned to this frame, so it always lines up even while a slide is still being scaled. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 [&_canvas]:!h-full [&_canvas]:!w-full">
          <ErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <Scene viewBox={viewBox} items={items} lift={lift} onReady={setReady} />
            </Suspense>
          </ErrorBoundary>
        </div>
        <svg {...svgProps} viewBox={box} className={`absolute inset-0 h-full w-full ${svgProps?.className ?? ''}`} role="img" aria-label={label}>
          {children?.(!ready)}
        </svg>
      </div>
    </div>
  )
}
