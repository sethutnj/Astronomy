import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import type { Bi } from '../tamil/lib'
import { useEffect, useRef, useState } from 'react'
import { DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'

const W = 960
const H = 500
const GM = 2_000_000 // px³/s²
const STAR_R = 18
const COLORS = ['#38bdf8', '#f472b6', '#4ade9b', '#fbbf24', '#a78bfa', '#fb7185', '#2dd4bf', '#facc15']
const MAX_TRAIL = 500
/** Launch speed (px/s) per px of drag. Below 1 so circular orbits need a comfortable drag. */
const DRAG_TO_SPEED = 0.6

type Body = { x: number; y: number; vx: number; vy: number; color: string; trail: [number, number][]; alive: boolean }
type Drag = { x0: number; y0: number; x1: number; y1: number }

const center = { x: W / 2, y: H / 2 }
const circularSpeed = (x: number, y: number) => Math.sqrt(GM / Math.hypot(x - center.x, y - center.y))

function step(b: Body, dt: number) {
  const ax = (px: number, py: number) => {
    const dx = center.x - px
    const dy = center.y - py
    const r3 = Math.pow(dx * dx + dy * dy, 1.5)
    return [(GM * dx) / r3, (GM * dy) / r3]
  }
  const [a1x, a1y] = ax(b.x, b.y)
  b.x += b.vx * dt + 0.5 * a1x * dt * dt
  b.y += b.vy * dt + 0.5 * a1y * dt * dt
  const [a2x, a2y] = ax(b.x, b.y)
  b.vx += 0.5 * (a1x + a2x) * dt
  b.vy += 0.5 * (a1y + a2y) * dt
}

/** Classify a launch from its energy. */
function describe(x: number, y: number, vx: number, vy: number) {
  const r = Math.hypot(x - center.x, y - center.y)
  const v = Math.hypot(vx, vy)
  const energy = (v * v) / 2 - GM / r
  const ratio = v / Math.sqrt(GM / r)
  if (energy >= 0) return { text: bi('Escapes: too fast to be held', 'தப்பிவிடும்: மிக அதிக வேகம்'), ratio }
  // Closest approach
  const h = (x - center.x) * vy - (y - center.y) * vx
  const a = -GM / (2 * energy)
  const e = Math.sqrt(Math.max(0, 1 + (2 * energy * h * h) / (GM * GM)))
  if (a * (1 - e) < STAR_R) return { text: bi('Falls into the star', 'விண்மீனுக்குள் விழும்'), ratio }
  if (e < 0.06) return { text: bi('Near-circular orbit', 'ஏறக்குறைய வட்டப் பாதை'), ratio }
  return { text: bi(`Elliptical orbit (e = ${e.toFixed(2)})`, `நீள்வட்டப் பாதை (e = ${e.toFixed(2)})`), ratio }
}

export function SandboxSlide() {
  const { t } = useLang()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const bodies = useRef<Body[]>([])
  const drag = useRef<Drag | null>(null)
  const paused = useRef(false)
  const [info, setInfo] = useState<{ text: Bi; ratio: number } | null>(null)
  const [count, setCount] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const launch = (x: number, y: number, vx: number, vy: number) => {
    const live = bodies.current.filter((b) => b.alive)
    const color = COLORS[(live.length + bodies.current.length) % COLORS.length]
    bodies.current = [...live.slice(-11), { x, y, vx, vy, color, trail: [], alive: true }]
    setInfo(describe(x, y, vx, vy))
    setCount(bodies.current.length)
  }

  const preset = (kind: 'circle' | 'ellipse' | 'escape') => {
    const x = center.x
    const y = center.y - 150
    const vc = circularSpeed(x, y)
    const v = kind === 'circle' ? vc : kind === 'ellipse' ? vc * 1.22 : vc * 1.5
    launch(x, y, v, 0)
  }

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    let frame = 0
    let last = performance.now()
    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (!paused.current) {
        for (const b of bodies.current) {
          if (!b.alive) continue
          for (let i = 0; i < 8; i++) step(b, dt / 8)
          b.trail.push([b.x, b.y])
          if (b.trail.length > MAX_TRAIL) b.trail.shift()
          const r = Math.hypot(b.x - center.x, b.y - center.y)
          if (r < STAR_R || r > 4000) b.alive = false
        }
      }

      ctx.clearRect(0, 0, W, H)
      // Star
      const g = ctx.createRadialGradient(center.x, center.y, 0, center.x, center.y, STAR_R * 3)
      g.addColorStop(0, 'rgba(255,200,90,0.9)')
      g.addColorStop(1, 'rgba(255,160,40,0)')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(center.x, center.y, STAR_R * 3, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#ffb347'
      ctx.beginPath()
      ctx.arc(center.x, center.y, STAR_R, 0, Math.PI * 2)
      ctx.fill()

      for (const b of bodies.current) {
        ctx.strokeStyle = b.color
        ctx.lineWidth = 2
        ctx.globalAlpha = b.alive ? 0.7 : 0.25
        ctx.beginPath()
        b.trail.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
        ctx.stroke()
        ctx.globalAlpha = 1
        if (b.alive) {
          ctx.fillStyle = b.color
          ctx.beginPath()
          ctx.arc(b.x, b.y, 6, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Aiming
      const d = drag.current
      if (d) {
        const vx = (d.x1 - d.x0) * DRAG_TO_SPEED
        const vy = (d.y1 - d.y0) * DRAG_TO_SPEED
        // Predicted path
        const ghost: Body = { x: d.x0, y: d.y0, vx, vy, color: '', trail: [], alive: true }
        ctx.setLineDash([4, 6])
        ctx.strokeStyle = 'rgba(255,255,255,0.45)'
        ctx.beginPath()
        ctx.moveTo(ghost.x, ghost.y)
        for (let i = 0; i < 700; i++) {
          step(ghost, 1 / 60)
          ctx.lineTo(ghost.x, ghost.y)
          if (Math.hypot(ghost.x - center.x, ghost.y - center.y) < STAR_R) break
        }
        ctx.stroke()
        ctx.setLineDash([])
        ctx.strokeStyle = '#fff'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(d.x0, d.y0)
        ctx.lineTo(d.x1, d.y1)
        ctx.stroke()
        ctx.fillStyle = '#fff'
        ctx.beginPath()
        ctx.arc(d.x0, d.y0, 6, 0, Math.PI * 2)
        ctx.fill()
      }
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [])

  const toCanvas = (e: React.PointerEvent) => {
    const rect = canvasRef.current!.getBoundingClientRect()
    return { x: ((e.clientX - rect.left) / rect.width) * W, y: ((e.clientY - rect.top) / rect.height) * H }
  }

  return (
    <DemoSlide
      fact="sandbox"
      kicker="Orbits & Gravity · 3"
      title={t('Orbit sandbox: launch your own satellites', 'நீங்களே துணைக்கோள்களை ஏவுங்கள்')}
      lead={t('Press and drag anywhere to aim. The arrow sets the direction and speed; let go to launch. The dotted line predicts the path. Can you make a perfect circle?', 'எங்கும் அழுத்தி இழுத்துக் குறி வையுங்கள். கோடு திசையையும் வேகத்தையும் காட்டும்; விட்டால் ஏவப்படும். புள்ளிக்கோடு பாதையைக் கணிக்கிறது. சரியான வட்டத்தை உருவாக்க முடியுமா?')}
      visual={
        <canvas
          ref={canvasRef}
          className="aspect-[48/25] w-full touch-none rounded-2xl border border-space-700 bg-space-950/70"
          role="img"
          aria-label={t('Orbit sandbox. Drag to launch satellites around the star, or use the buttons.', 'விண்மீனைச் சுற்றித் துணைக்கோள்களை ஏவ இழுங்கள், அல்லது பொத்தான்களைப் பயன்படுத்துங்கள்.')}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            const p = toCanvas(e)
            drag.current = { x0: p.x, y0: p.y, x1: p.x, y1: p.y }
          }}
          onPointerMove={(e) => {
            if (!drag.current) return
            const p = toCanvas(e)
            drag.current = { ...drag.current, x1: p.x, y1: p.y }
            const d = drag.current
            setInfo(describe(d.x0, d.y0, (d.x1 - d.x0) * DRAG_TO_SPEED, (d.y1 - d.y0) * DRAG_TO_SPEED))
          }}
          onPointerUp={() => {
            const d = drag.current
            drag.current = null
            if (d && Math.hypot(d.x1 - d.x0, d.y1 - d.y0) > 3) launch(d.x0, d.y0, (d.x1 - d.x0) * DRAG_TO_SPEED, (d.y1 - d.y0) * DRAG_TO_SPEED)
          }}
          onPointerCancel={() => (drag.current = null)}
        />
      }
      panel={
        <>
          <Panel className="space-y-3">
            <div className="text-sm font-medium text-dim">{t('Quick launches from the same spot', 'ஒரே இடத்திலிருந்து விரைவு ஏவல்')}</div>
            <div className="grid grid-cols-3 gap-2">
              <button type="button" onClick={() => preset('circle')} className="rounded-lg border border-space-600 py-2 text-sm hover:border-aurora">{t('Circle', 'வட்டம்')}</button>
              <button type="button" onClick={() => preset('ellipse')} className="rounded-lg border border-space-600 py-2 text-sm hover:border-earth">{t('Ellipse', 'நீள்வட்டம்')}</button>
              <button type="button" onClick={() => preset('escape')} className="rounded-lg border border-space-600 py-2 text-sm hover:border-[#f472b6]">{t('Escape', 'தப்பல்')}</button>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  paused.current = !paused.current
                  setIsPaused(paused.current)
                }}
                className="flex-1 rounded-lg border border-space-600 py-1.5 text-sm text-dim hover:text-star"
              >
                {isPaused ? t('Resume', 'தொடர்') : t('Pause', 'நிறுத்து')}
              </button>
              <button
                type="button"
                onClick={() => {
                  bodies.current = []
                  setCount(0)
                  setInfo(null)
                }}
                className="flex-1 rounded-lg border border-space-600 py-1.5 text-sm text-dim hover:text-star"
              >
                {t('Clear all', 'எல்லாம் அழி')}
              </button>
            </div>
          </Panel>
          <Panel className="grid grid-cols-2 gap-4" >
            <Stat label={t('Launch', 'ஏவல்')} value={info ? t(...info.text) : t('Drag to aim', 'இழுத்துக் குறி வையுங்கள்')} />
            <Stat label={t('Speed', 'வேகம்')} value={info ? `${info.ratio.toFixed(2)}×` : '–'} hint={t('of circular speed here', 'இங்குள்ள வட்டப்பாதை வேகத்தில்')} />
          </Panel>
          <p className="text-sm text-dim">{t(`${count} satellite${count === 1 ? '' : 's'} launched`, `ஏவியவை: ${count}`)}</p>
          <BasicOnly>
            <p className="text-dim">{t('Try: launch sideways, not towards the star. Too slow and it falls in; too fast and it flies away.', 'முயலுங்கள்: விண்மீனை நோக்கி அல்ல, பக்கவாட்டில் ஏவுங்கள். வேகம் குறைந்தால் உள்ளே விழும்; கூடினால் பறந்துவிடும்.')}</p>
          </BasicOnly>
          <Advanced title={t('Energy decides the shape', 'வடிவத்தைத் தீர்மானிப்பது ஆற்றல்')}>
            <p>{t('Total energy E = ½v² − GM/r. E < 0: bound ellipse. E = 0: parabola (just escapes). E > 0: hyperbola.', 'மொத்த ஆற்றல் E = ½v² − GM/r. E < 0: நீள்வட்டம். E = 0: பரவளையம் (தப்பும் எல்லை). E > 0: அதிபரவளையம்.')}</p>
            <p className="mt-2">{t('Escape needs v ≥ √2 × circular speed ≈ 1.41×. The simulation uses velocity-Verlet integration.', 'தப்ப v ≥ √2 × வட்டப்பாதை வேகம் ≈ 1.41× தேவை. இந்தக் கணிப்பு velocity-Verlet முறையைப் பயன்படுத்துகிறது.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
