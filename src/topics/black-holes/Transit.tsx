import { useRef, useState } from 'react'
import { PlayButton, Segmented, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const STARS = {
  sun: { label: 'Sun-like star', radiusRe: 109, color: '#ffe2a8', type: 'sunlike' },
  dwarf: { label: 'Red dwarf', radiusRe: 13, color: '#ff8a5c', type: 'dwarf' },
} as const
type StarId = keyof typeof STARS

const STAR_PX = 110
const CYCLE = 6 // seconds per orbit in the animation
const SAMPLES = 240

/** Area of overlap of two circles (radii r1, r2, centres d apart) as a fraction of the first circle's area. */
function overlapFraction(r1: number, r2: number, d: number) {
  if (d >= r1 + r2) return 0
  if (d <= Math.abs(r1 - r2)) return r2 <= r1 ? (r2 * r2) / (r1 * r1) : 1
  const a = r1 * r1 * Math.acos((d * d + r1 * r1 - r2 * r2) / (2 * d * r1))
  const b = r2 * r2 * Math.acos((d * d + r2 * r2 - r1 * r1) / (2 * d * r2))
  const c = 0.5 * Math.sqrt((-d + r1 + r2) * (d + r1 - r2) * (d - r1 + r2) * (d + r1 + r2))
  return (a + b - c) / (Math.PI * r1 * r1)
}

const VIEW = [-160, -145, 320, 290] as const

export function TransitSlide() {
  const [star, setStar] = useState<StarId>('sun')
  const [planetRe, setPlanetRe] = useState(11.2)
  const [noise, setNoise] = useState<'off' | 'on'>('off')
  const [playing, setPlaying] = useState(true)
  const [phase, setPhase] = useState(0.2)
  const [curve, setCurve] = useState<number[]>([])
  const noiseSeed = useRef(1)

  const s = STARS[star]
  const ratio = planetRe / s.radiusRe
  const depth = Math.min(1, ratio * ratio)
  const planetPx = Math.max(2, ratio * STAR_PX)
  const px = -320 + phase * 640 // planet x relative to star centre
  const py = 25

  usePlayLoop(playing, (dt) => {
    const next = (phase + dt / CYCLE) % 1
    setPhase(next)
    const x = -320 + next * 640
    const blocked = overlapFraction(STAR_PX, planetPx, Math.hypot(x, py))
    // Simple pseudo-random noise
    noiseSeed.current = (noiseSeed.current * 16807) % 2147483647
    const n = noise === 'on' ? ((noiseSeed.current / 2147483647) - 0.5) * 0.0012 : 0
    setCurve((c) => [...c.slice(-(SAMPLES - 1)), 1 - blocked + n])
  })

  const yRange = Math.max(depth * 1.6, 0.003)
  const plotY = (b: number) => 20 + ((1 - b) / yRange) * 150
  const path = curve.map((b, i) => `${i ? 'L' : 'M'} ${(i / (SAMPLES - 1)) * 600} ${plotY(b).toFixed(1)}`).join(' ')
  const detectable = depth > (noise === 'on' ? 0.0008 : 0)

  const items: Item[] = [
    { k: 'star', type: s.type, x: 0, y: 0, r: STAR_PX, color: s.color, detail: 3 },
    // The planet is in front of the star, so we see its dark night side.
    { k: 'ball', x: px, y: py, r: planetPx, z: STAR_PX + planetPx, color: '#7d86c8', sun: [0.25, 0.3, -1], night: 0.05, detail: planetPx > 20 ? 2 : 1 },
  ]

  return (
    <DemoSlide
      kicker="Black Holes & Exoplanets · 3"
      title="Finding planets around other stars"
      lead={<>We can't usually see <Term id="exoplanet">exoplanets</Term> directly: their stars are billions of times brighter. But when a planet passes in front of its star, the starlight dims a tiny bit. This “transit method” has found thousands of worlds.</>}
      visual={
        <div className="space-y-3 rounded-2xl border border-space-700 bg-space-950/60 p-3 lg:grid lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-5 lg:space-y-0">
          <Stage3D viewBox={VIEW} maxVh={34} className="w-full" label="A planet passing in front of its star" items={items} under={<circle r={STAR_PX + 25} fill={s.color} opacity={0.12} />}>
            {(flat) => flat && (<>
              <circle r={STAR_PX} fill={s.color} />
              <circle cx={px} cy={py} r={planetPx} fill="#0b0d1f" stroke="#334" />
            </>)}
          </Stage3D>
          <svg viewBox="0 0 600 200" className="w-full" role="img" aria-label={`Light curve: brightness dips by ${(depth * 100).toFixed(3)}%`}>
            <text x={0} y={16} fill="var(--color-dim)" fontSize={17}>Brightness we measure →  time</text>
            <line x1={0} y1={plotY(1)} x2={600} y2={plotY(1)} stroke="var(--color-space-600)" strokeDasharray="3 5" />
            <line x1={0} y1={plotY(1 - depth)} x2={600} y2={plotY(1 - depth)} stroke="#f472b6" strokeOpacity={0.4} strokeDasharray="3 5" />
            <text x={596} y={plotY(1 - depth) - 4} fill="#f472b6" fontSize={17} textAnchor="end">−{(depth * 100).toPrecision(2)}%</text>
            <path d={path} fill="none" stroke="#fde68a" strokeWidth={2} />
          </svg>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <Segmented label="Star" value={star} onChange={(v) => { setStar(v); setCurve([]) }} options={[{ value: 'sun', label: STARS.sun.label }, { value: 'dwarf', label: STARS.dwarf.label }]} />
            <Slider label="Planet size" value={planetRe} min={0.5} max={15} step={0.1} onChange={(v) => { setPlanetRe(v); setCurve([]) }} display={`${planetRe.toFixed(1)} × Earth`} accent="#f472b6" />
            <div className="flex flex-wrap gap-1.5">
              {[['Earth', 1], ['Neptune', 3.9], ['Jupiter', 11.2]].map(([n, v]) => (
                <button key={n} type="button" onClick={() => { setPlanetRe(v as number); setCurve([]) }} className="rounded-full border border-space-600 px-2.5 py-1 text-xs text-dim hover:text-star">{n}-sized</button>
              ))}
            </div>
            <div className="flex items-end justify-between gap-3">
              <Segmented label="Real-world noise" value={noise} onChange={(v) => { setNoise(v); setCurve([]) }} options={[{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]} />
              <PlayButton playing={playing} onToggle={() => setPlaying((p) => !p)} />
            </div>
          </Panel>
          <Callout color={detectable ? 'var(--color-aurora)' : '#fb923c'}>
            {detectable ? `Dip of ${(depth * 100).toPrecision(2)}%: planet detected!` : 'The dip is lost in the noise: too small to see'}
          </Callout>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label="Light blocked" value={`${(depth * 1e6).toLocaleString(undefined, { maximumFractionDigits: 0 })} ppm`} hint="parts per million" />
            <Stat label="Planet ÷ star width" value={`1 / ${Math.round(1 / ratio)}`} />
          </Panel>
          <BasicOnly>
            <p className="text-dim">Small stars make small planets much easier to spot. Over 6,000 exoplanets are now confirmed, many found by NASA's Kepler and TESS telescopes.</p>
          </BasicOnly>
          <Advanced title="Reading the light curve">
            <p>Depth = (R<sub>p</sub> / R<sub>★</sub>)², so R<sub>p</sub> = R<sub>★</sub>√depth. The time between dips gives the orbital period, and Kepler's third law then gives the orbit size.</p>
            <p className="mt-2">During a transit, starlight also filters through the planet's atmosphere, so JWST can read its spectrum: water, CO₂ and more.</p>
          </Advanced>
        </>
      }
    />
  )
}
