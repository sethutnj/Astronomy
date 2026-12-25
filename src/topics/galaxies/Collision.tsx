import { useLang } from '../../hooks/useLang'
import { useEffect, useRef, useState } from 'react'
import { PlayButton, Segmented, Slider } from '../../components/Controls'
import { DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { seeded } from '../stars/physics'

const W = 960
const H = 500
const SCALE = 17 // px per simulation unit
const EPS2 = 0.3 // softening², stops forces blowing up at the cores
const GM = 1
const N_PER = 700
const DT = 0.02
const MYR_PER_UNIT = 12 // rough label only

/** Shades of the blue galaxy, then of the orange one. The pink is new stars being born. */
const TINTS = ['#93c5fd', '#dbeafe', '#6ea2f5', '#f79ac0', '#fdba74', '#ffe4c0', '#ee9450', '#f78fa0']
const SHADES = 4

type Core = { x: number; y: number; vx: number; vy: number }
type Star = { x: number; y: number; vx: number; vy: number; g: 0 | 1 }
type Spin = 'same' | 'opposite'

function setup(spin: Spin) {
  const d = 18
  const b = 6
  const v = Math.sqrt((2 * 2 * GM) / Math.hypot(d, b)) // parabolic approach
  const cores: Core[] = [
    { x: -d / 2, y: -b / 2, vx: v / 2, vy: 0 },
    { x: d / 2, y: b / 2, vx: -v / 2, vy: 0 },
  ]
  const rnd = seeded(9)
  const stars: Star[] = []
  cores.forEach((c, g) => {
    const dir = g === 1 && spin === 'opposite' ? -1 : 1
    for (let i = 0; i < N_PER; i++) {
      const r = 1 + Math.pow(rnd(), 0.8) * 4
      const a = rnd() * Math.PI * 2
      const vc = Math.sqrt((GM * r * r) / Math.pow(r * r + EPS2, 1.5))
      stars.push({
        x: c.x + r * Math.cos(a),
        y: c.y + r * Math.sin(a),
        vx: c.vx - dir * vc * Math.sin(a),
        vy: c.vy + dir * vc * Math.cos(a),
        g: g as 0 | 1,
      })
    }
  })
  return { cores, stars, t: 0 }
}

function accel(x: number, y: number, cores: Core[], skip = -1) {
  let ax = 0
  let ay = 0
  cores.forEach((c, i) => {
    if (i === skip) return
    const dx = c.x - x
    const dy = c.y - y
    const f = GM / Math.pow(dx * dx + dy * dy + EPS2, 1.5)
    ax += f * dx
    ay += f * dy
  })
  return [ax, ay]
}

export function CollisionSlide() {
  const { lang, t } = useLang()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [spin, setSpin] = useState<Spin>('same')
  const [speed, setSpeed] = useState(1)
  const [playing, setPlaying] = useState(true)
  const [time, setTime] = useState(0)
  const [run, setRun] = useState(0)
  const live = useRef({ speed, playing })
  useEffect(() => {
    live.current = { speed, playing }
  }, [speed, playing])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const sim = setup(spin)
    let frame = 0
    let ui = 0

    const loop = () => {
      const { speed: sp, playing: pl } = live.current
      if (pl) {
        const steps = Math.round(6 * sp)
        for (let s = 0; s < steps; s++) {
          // Leapfrog (kick-drift-kick) for cores and stars
          const ca = sim.cores.map((c, i) => accel(c.x, c.y, sim.cores, i))
          sim.cores.forEach((c, i) => { c.vx += 0.5 * DT * ca[i][0]; c.vy += 0.5 * DT * ca[i][1] })
          for (const st of sim.stars) {
            const [ax, ay] = accel(st.x, st.y, sim.cores)
            st.vx += 0.5 * DT * ax
            st.vy += 0.5 * DT * ay
            st.x += DT * st.vx
            st.y += DT * st.vy
          }
          sim.cores.forEach((c) => { c.x += DT * c.vx; c.y += DT * c.vy })
          const cb = sim.cores.map((c, i) => accel(c.x, c.y, sim.cores, i))
          sim.cores.forEach((c, i) => { c.vx += 0.5 * DT * cb[i][0]; c.vy += 0.5 * DT * cb[i][1] })
          for (const st of sim.stars) {
            const [ax, ay] = accel(st.x, st.y, sim.cores)
            st.vx += 0.5 * DT * ax
            st.vy += 0.5 * DT * ay
          }
          sim.t += DT
        }
      }

      ctx.fillStyle = 'rgba(3,4,11,0.55)'
      ctx.fillRect(0, 0, W, H)
      const cx = (sim.cores[0].x + sim.cores[1].x) / 2
      const cy = (sim.cores[0].y + sim.cores[1].y) / 2
      // Stars are small triangles in a few shades, drawn one shade at a time
      TINTS.forEach((tint, k) => {
        ctx.fillStyle = tint
        ctx.beginPath()
        for (let i = k % SHADES; i < sim.stars.length; i += SHADES) {
          const st = sim.stars[i]
          const x = W / 2 + (st.x - cx) * SCALE
          const y = H / 2 + (st.y - cy) * SCALE
          if (st.g !== Math.floor(k / SHADES) || x < 0 || y < 0 || x > W || y > H) continue
          const size = 1.5 + ((i * 7) % 10) * 0.24
          for (let c = 0; c < 3; c++) ctx[c ? 'lineTo' : 'moveTo'](x + Math.cos(i + c * 2.094) * size, y + Math.sin(i + c * 2.094) * size)
          ctx.closePath()
        }
        ctx.fill()
      })
      for (const c of sim.cores) {
        const x = W / 2 + (c.x - cx) * SCALE
        const y = H / 2 + (c.y - cy) * SCALE
        const g = ctx.createRadialGradient(x, y, 0, x, y, 16)
        g.addColorStop(0, 'rgba(255,245,220,1)')
        g.addColorStop(1, 'rgba(255,220,160,0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(x, y, 16, 0, Math.PI * 2)
        ctx.fill()
      }
      if (++ui % 10 === 0) setTime(sim.t)
      frame = requestAnimationFrame(loop)
    }
    ctx.fillStyle = '#03040b'
    ctx.fillRect(0, 0, W, H)
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [spin, run])

  return (
    <DemoSlide
      fact="collision"
      kicker="Galaxies · 3"
      title={t('When galaxies collide', 'விண்மீன் திரள்கள் மோதும்போது')}
      lead={t('Galaxies often crash into each other. Their stars almost never hit (they are too far apart), but gravity flings out long “tidal tails” and the two eventually merge into one bigger galaxy.', 'விண்மீன் திரள்கள் அடிக்கடி மோதுகின்றன. விண்மீன்கள் ஏறக்குறைய மோதுவதே இல்லை (இடைவெளி மிக அதிகம்); ஆனால் ஈர்ப்பு நீண்ட “ஓத வால்களை” வீசுகிறது; இறுதியில் இரண்டும் ஒரே பெரிய திரளாகின்றன.')}
      visual={<canvas ref={canvasRef} className="aspect-[48/25] w-full rounded-2xl border border-space-700 bg-[#03040b]" role="img" aria-label={t('Simulation of two disk galaxies colliding and forming tidal tails', 'இரு வட்டுத் திரள்கள் மோதி ஓத வால்களை உருவாக்கும் உருவகம்')} />}
      panel={
        <>
          <Panel className="space-y-4">
            <div className="flex items-center justify-between">
              <Stat label={t('Time since start', 'தொடங்கி ஆன காலம்')} value={t(`≈ ${Math.round(time * MYR_PER_UNIT)} million years`, `≈ ${Math.round((time * MYR_PER_UNIT) / 10)} கோடி ஆண்டுகள்`)} hint={t('rough scale', 'தோராயமாக')} />
              <PlayButton playing={playing} onToggle={() => setPlaying((p) => !p)} />
            </div>
            <Slider label={t('Simulation speed', 'ஓட்ட வேகம்')} value={speed} min={0.25} max={3} step={0.25} onChange={setSpeed} display={`${speed}×`} />
            <Segmented label={t('Orange galaxy spins', 'ஆரஞ்சுத் திரளின் சுழற்சி')} value={spin} onChange={setSpin} options={[{ value: 'same', label: t('Same way', 'அதே திசை') }, { value: 'opposite', label: t('Opposite way', 'எதிர்த் திசை') }]} />
            <button type="button" onClick={() => setRun((r) => r + 1)} className="w-full rounded-full bg-sun py-2 font-semibold text-space-950 hover:brightness-110">{t('Restart collision', 'மீண்டும் மோதவிடு')}</button>
          </Panel>
          <BasicOnly>
            <p className="text-dim">{t('Our Milky Way and the Andromeda Galaxy are heading towards each other at about 110 km/s. They may merge in several billion years.', 'நம் பால்வெளியும் ஆண்ட்ரோமெடா திரளும் வினாடிக்குச் சுமார் 110 கி.மீ வேகத்தில் நெருங்குகின்றன. பல நூறு கோடி ஆண்டுகளில் அவை ஒன்றாகலாம்.')}</p>
          </BasicOnly>
          <Advanced title={t('About this model', 'இந்த மாதிரி பற்றி')}>
            <p>{lang === 'ta' ? <>ஒவ்வொரு திரளும் ஒரு கனமான மையமும் அதைச் சுற்றும் நிறையற்ற 700 “சோதனை விண்மீன்களும்” கொண்டது (1972-இல் டூம்ரே சகோதரர்கள் பயன்படுத்திய முறை). மோதலின் திசையிலேயே சுழலும் விண்மீன்கள் நீண்ட வால்களாக வீசப்படுகின்றன.</> : <>Each galaxy is a heavy core plus 700 massless “test stars” orbiting it (a restricted N-body model, as used by Toomre &amp; Toomre in 1972). Stars that spin the same way as the encounter get flung out into long tails.</>}</p>
            <p className="mt-2">{t('Recent studies give roughly a 50:50 chance that the Milky Way and Andromeda merge within the next 10 billion years.', 'பால்வெளியும் ஆண்ட்ரோமெடாவும் அடுத்த 1,000 கோடி ஆண்டுகளுக்குள் இணைய ஏறக்குறைய 50:50 வாய்ப்பு என்று அண்மை ஆய்வுகள் கூறுகின்றன.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
