import { useState } from 'react'
import { PlayButton } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import { seeded } from '../stars/physics'

const W = 640
const H = 380
/** One SVG unit = 1 million light-years. */
const H0 = 70 // km/s per megaparsec
const KMS_PER_MLY = H0 / 3.262
const A_MAX = 1.6

type Gal = { x: number; y: number; tilt: number; hue: number; r: number }

const GALAXIES: Gal[] = (() => {
  const rnd = seeded(42)
  const list: Gal[] = []
  while (list.length < 24) {
    const x = 60 + rnd() * (W - 120)
    const y = 50 + rnd() * (H - 100)
    if (list.some((g) => Math.hypot(g.x - x, g.y - y) < 60)) continue
    list.push({ x, y, tilt: rnd() * 180, hue: 200 + rnd() * 60, r: 5 + rnd() * 4 })
  }
  return list
})()

/** Fade from the galaxy's own bluish colour to red as its light is stretched more. */
function redshiftColor(hue: number, stretch: number) {
  const k = Math.min(1, stretch / 200)
  return `hsl(${hue + (360 - hue) * k} ${70 + 15 * k}% ${78 - 12 * k}%)`
}

export function HubbleSlide() {
  const [home, setHome] = useState(7)
  const [a, setA] = useState(1)
  const [playing, setPlaying] = useState(false)
  usePlayLoop(playing, (dt) => {
    const n = Math.min(A_MAX, a + dt * 0.2)
    setA(n)
    if (n >= A_MAX) setPlaying(false)
  })

  const h = GALAXIES[home]
  // Positions as seen from the home galaxy: every separation grows by the factor a.
  const pos = GALAXIES.map((g) => ({ x: h.x + (g.x - h.x) * a, y: h.y + (g.y - h.y) * a }))
  const data = GALAXIES.map((g, i) => {
    const d = Math.hypot(g.x - h.x, g.y - h.y) * a
    return { i, d, v: d * KMS_PER_MLY }
  }).filter((p) => p.i !== home)
  const maxD = 700
  const maxV = maxD * KMS_PER_MLY

  return (
    <DemoSlide
      kicker="Cosmology · 2"
      title="The expanding Universe"
      lead={<>In 1929 Edwin Hubble found that distant galaxies are all moving away from us, and the farther they are, the faster they go. Their light is stretched to red: a <Term id="redshift">redshift</Term>. Pick any galaxy as "home" and press play.</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-[#03040b] p-3">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full touch-none" role="img" aria-label="Galaxies moving apart as space expands">
            {GALAXIES.map((g, i) => {
              const p = pos[i]
              if (p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) return null
              const isHome = i === home
              return (
                <g key={i} className="cursor-pointer" onClick={() => { setHome(i); setA(1); setPlaying(false) }}>
                  {!isHome && a > 1.02 && (
                    <line x1={h.x + (g.x - h.x)} y1={h.y + (g.y - h.y)} x2={p.x} y2={p.y} stroke="#f87171" strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="3 3" />
                  )}
                  <ellipse cx={p.x} cy={p.y} rx={g.r * 1.6} ry={g.r * 0.7} transform={`rotate(${g.tilt} ${p.x} ${p.y})`} fill={isHome ? '#fbbf24' : redshiftColor(g.hue, Math.hypot(g.x - h.x, g.y - h.y) * (a - 1))} opacity={0.9} />
                  <circle cx={p.x} cy={p.y} r={2} fill="#fff" />
                  <circle cx={p.x} cy={p.y} r={18} fill="transparent" />
                  {isHome && (
                    <>
                      <circle cx={p.x} cy={p.y} r={16} fill="none" stroke="#fbbf24" strokeWidth={2} />
                      <text x={p.x} y={p.y - 22} fill="#fbbf24" fontSize={19} fontWeight={600} textAnchor="middle">home</text>
                    </>
                  )}
                </g>
              )
            })}
          </svg>
          <p className="mt-2 text-center text-sm text-dim">Click any galaxy to live there. From every galaxy, all the others rush away: there is no centre.</p>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <Stat label="Space stretched by" value={`${Math.round((a - 1) * 100)}%`} />
              <div className="flex gap-2">
                <PlayButton playing={playing} onToggle={() => { if (a >= A_MAX) setA(1); setPlaying((p) => !p) }} />
                <button type="button" onClick={() => { setA(1); setPlaying(false) }} className="rounded-full border border-space-600 px-3 py-1.5 text-sm text-dim hover:text-star">Reset</button>
              </div>
            </div>
            <div>
              <div className="mb-1 text-sm font-medium text-dim">Speed vs distance (from home)</div>
              <svg viewBox="0 0 300 198" className="w-full" role="img" aria-label="Hubble plot: speed grows in proportion to distance">
                <line x1={40} y1={160} x2={290} y2={160} stroke="var(--color-space-600)" />
                <line x1={40} y1={10} x2={40} y2={160} stroke="var(--color-space-600)" />
                <line x1={40} y1={160} x2={290} y2={10} stroke="#fbbf24" strokeOpacity={0.35} strokeDasharray="4 4" />
                {data.map((p) => (
                  <circle key={p.i} cx={40 + (p.d / maxD) * 250} cy={160 - (p.v / maxV) * 150} r={4} fill="#f87171" />
                ))}
                <text x={165} y={194} fill="var(--color-dim)" fontSize={15} textAnchor="middle">distance (million light-years)</text>
                <text x={16} y={85} fill="var(--color-dim)" fontSize={15} textAnchor="middle" transform="rotate(-90 16 85)">speed away</text>
                <text x={40} y={176} fill="var(--color-dim)" fontSize={15} textAnchor="middle">0</text>
                <text x={290} y={176} fill="var(--color-dim)" fontSize={15} textAnchor="end">{maxD}</text>
              </svg>
            </div>
          </Panel>
          <Callout color="#f87171">Twice as far away → twice as fast</Callout>
          <BasicOnly>
            <Panel>
              <p className="text-dim">Think of raisins in a rising loaf of bread. As the dough swells, every raisin sees every other raisin moving away, and the far ones move away fastest. The galaxies are not flying through space: space itself is stretching.</p>
            </Panel>
          </BasicOnly>
          <Advanced title="Hubble's law">
            <p><span className="font-mono text-star">v = H₀ × d</span>, with H₀ ≈ 70 km/s per megaparsec (1 Mpc ≈ 3.26 million light-years). Running the expansion backwards, 1/H₀ ≈ 14 billion years: a first estimate of the age of the Universe. Measurements of H₀ disagree slightly (≈ 67 vs ≈ 73): the "Hubble tension" is an open puzzle.</p>
          </Advanced>
        </>
      }
    />
  )
}
