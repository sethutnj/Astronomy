import { useEffect, useRef } from 'react'

type Star = { x: number; y: number; r: number; base: number; speed: number; phase: number; hue: string }

const HUES = ['255,255,255', '255,240,220', '210,225,255', '255,220,200']

/** Where each shooting star starts (distance from the right edge) and when it first appears. */
const SHOOTING_STARS = [
  { right: '0px', delay: '2s' },
  { right: '500px', delay: '12s' },
  { right: '1000px', delay: '22s' },
  { right: '0px', delay: '32s' },
  { right: '200px', delay: '42s' },
]

/**
 * Twinkling stars drawn on a canvas, plus the club site's occasional shooting stars (pure CSS),
 * over the night-sky photo set on <body> in index.css.
 */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let stars: Star[] = []
    let frame = 0
    let w = 0
    let h = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round((w * h) / 3500)
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() < 0.08 ? Math.random() * 1.2 + 1 : Math.random() * 0.9 + 0.2,
        base: Math.random() * 0.6 + 0.25,
        speed: Math.random() * 1.5 + 0.3,
        phase: Math.random() * Math.PI * 2,
        hue: HUES[Math.floor(Math.random() * HUES.length)],
      }))
      if (reduceMotion) draw(0)
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      const time = t / 1000
      for (const s of stars) {
        const alpha = reduceMotion ? s.base : s.base * (0.65 + 0.35 * Math.sin(time * s.speed + s.phase))
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${s.hue},${alpha})`
        ctx.fill()
      }
    }

    const loop = (t: number) => {
      draw(t)
      frame = requestAnimationFrame(loop)
    }

    resize()
    window.addEventListener('resize', resize)
    if (!reduceMotion) frame = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="tasc-sky pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      {SHOOTING_STARS.map((s, i) => (
        <span key={i} className="tasc-shooting-star" style={{ right: s.right, animationDelay: s.delay }} />
      ))}
    </div>
  )
}
