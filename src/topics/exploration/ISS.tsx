import { useState } from 'react'
import { PlayButton, Segmented, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { More } from '../../components/More'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const GM = 3.986e14
const R = 6.371e6
const CX = 320
const CY = 190
const ORBIT_PX = 170
const SECONDS_PER_ORBIT_ON_SCREEN = 8

type Preset = 'iss' | 'gps' | 'geo'
const PRESETS: Record<Preset, { km: number; label: string }> = {
  iss: { km: 400, label: 'ISS (400 km)' },
  gps: { km: 20_200, label: 'GPS (20,200 km)' },
  geo: { km: 35_786, label: 'Geostationary' },
}

const LIFE = [
  { title: 'Sleeping', text: 'Astronauts sleep in sleeping bags tied to the wall, so they don’t drift around.' },
  { title: 'Water', text: 'About 98% of water, including sweat and urine, is cleaned and reused.' },
  { title: 'Exercise', text: 'Two hours a day on a treadmill and weights, or muscles and bones weaken.' },
  { title: 'Food', text: 'No crumbs allowed: tortillas instead of bread, and drinks sipped from pouches.' },
]

function fmtPeriod(s: number) {
  const h = Math.floor(s / 3600)
  const m = Math.round((s % 3600) / 60)
  return h ? `${h} h ${m} min` : `${m} min`
}

const VIEW = [0, 0, 640, 380] as const

export function ISSSlide() {
  const [logH, setLogH] = useState(Math.log10(400))
  const [sim, setSim] = useState({ theta: Math.PI, minutes: 0, sunrises: 0 })
  const [playing, setPlaying] = useState(true)

  const h = 10 ** logH * 1000
  const r = R + h
  const v = Math.sqrt(GM / r)
  const T = (2 * Math.PI * r) / v
  const g = (R / r) ** 2
  const earthPx = (ORBIT_PX * R) / r
  const inShadow = (th: number) => Math.cos(th) > 0 && Math.abs(Math.sin(th) * ORBIT_PX) < earthPx

  usePlayLoop(playing, (dt) => {
    const dTheta = (dt / SECONDS_PER_ORBIT_ON_SCREEN) * 2 * Math.PI
    const theta = sim.theta + dTheta
    const sunrise = inShadow(sim.theta) && !inShadow(theta)
    setSim({ theta, minutes: sim.minutes + (dt / SECONDS_PER_ORBIT_ON_SCREEN) * (T / 60), sunrises: sim.sunrises + (sunrise ? 1 : 0) })
  })

  const setAltitude = (lh: number) => {
    setLogH(lh)
    setSim((s) => ({ ...s, minutes: 0, sunrises: 0 }))
  }
  const preset = (Object.keys(PRESETS) as Preset[]).find((k) => Math.abs(Math.log10(PRESETS[k].km) - logH) < 0.005)
  // Screen y grows downward, so subtract sin to orbit anticlockwise.
  const sx = CX + ORBIT_PX * Math.cos(sim.theta)
  const sy = CY - ORBIT_PX * Math.sin(sim.theta)
  const dark = inShadow(sim.theta)

  const items: Item[] = [
    // From above the North Pole, turning once in 23 h 56 min like the real Earth.
    { k: 'earth', x: CX, y: CY, r: earthPx, pitch: 90, tilt: 0, turn: (sim.minutes / 1436) * 360, sun: [-1, 0, 0], detail: 5 },
    { k: 'station', x: sx, y: sy, r: 17, angle: sim.theta, dim: dark },
  ]

  return (
    <DemoSlide
      kicker="Space exploration · 3"
      title="Living in orbit"
      lead={<>The International Space Station circles Earth about 400 km up, which is closer than Delhi is to Mumbai. Astronauts float not because gravity is gone, but because they are always falling around Earth: <Term id="orbit">orbiting</Term>.</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-[#03040b] p-3">
          <Stage3D
            viewBox={VIEW}
            className="w-full"
            label={`Satellite at ${Math.round(h / 1000)} km, orbit every ${fmtPeriod(T)}`}
            items={items}
            under={
              <>
                {/* Earth's shadow */}
                <rect x={CX} y={CY - earthPx} width={340} height={earthPx * 2} fill="#000" opacity={0.45} />
                <circle cx={CX} cy={CY} r={ORBIT_PX} fill="none" stroke="var(--color-space-600)" strokeDasharray="4 5" />
              </>
            }
          >
            {(flat) => (<>
            {/* Sunlight from the left */}
            {[60, 120, 190, 260, 320].map((y) => <line key={y} x1={0} y1={y} x2={40} y2={y} stroke="#fbbf24" strokeWidth={2} opacity={0.6} />)}
            <text x={8} y={30} fill="#fbbf24" fontSize={20}>Sunlight →</text>
            {flat && <circle cx={CX} cy={CY} r={earthPx} fill="#1d4ed8" />}
            {flat && <g transform={`translate(${sx} ${sy}) rotate(${(-sim.theta * 180) / Math.PI})`} opacity={dark ? 0.55 : 1}>
              <rect x={-14} y={-3} width={28} height={6} fill={dark ? '#64748b' : '#fbbf24'} />
              <rect x={-3} y={-9} width={6} height={18} fill="#e5e7eb" />
            </g>}
            <text x={630} y={370} fill="var(--color-dim)" fontSize={20} textAnchor="end">orbit to scale · time sped up</text>
            </>)}
          </Stage3D>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-3">
            <Segmented<Preset | 'custom'> label="Orbit" value={preset ?? 'custom'} onChange={(k) => k !== 'custom' && setAltitude(Math.log10(PRESETS[k].km))} options={(Object.keys(PRESETS) as Preset[]).map((k) => ({ value: k, label: PRESETS[k].label }))} />
            <Slider label="Height above Earth" value={logH} min={Math.log10(200)} max={Math.log10(36_000)} step={0.005} onChange={setAltitude} display={`${Math.round(h / 1000).toLocaleString()} km`} accent="#60a5fa" />
            <div className="grid grid-cols-2 gap-3">
              <Stat label="Speed" value={`${(v / 1000).toFixed(2)} km/s`} hint={`${Math.round((v * 3.6) / 1000).toLocaleString()} thousand km/h`} />
              <Stat label="One orbit" value={fmtPeriod(T)} />
              <Stat label="Sunrises per day" value={(86400 / T).toFixed(1)} />
              <Stat label="Gravity there" value={`${Math.round(g * 100)}%`} hint="of what you feel" />
            </div>
            <div className="flex items-center justify-between text-sm text-dim">
              <span>Elapsed: {fmtPeriod(sim.minutes * 60)} · sunrises seen: <span className="text-star">{sim.sunrises}</span></span>
              <PlayButton playing={playing} onToggle={() => setPlaying((p) => !p)} />
            </div>
          </Panel>
          <Callout color="#60a5fa">{preset === 'geo' ? 'One orbit = one day: it hovers over the same spot' : `${Math.round(g * 100)}% of gravity, yet weightless: free fall!`}</Callout>
          <BasicOnly>
            <More title="How astronauts live: sleep, water, exercise and food">
              <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
                {LIFE.map((l) => (
                  <div key={l.title}><dt className="font-semibold">{l.title}</dt><dd className="text-dim">{l.text}</dd></div>
                ))}
              </dl>
            </More>
          </BasicOnly>
          <Advanced title="Orbital speed">
            <p>Gravity provides the centripetal force: <span className="font-mono text-star">v = √(GM/r)</span> and <span className="font-mono text-star">T = 2π√(r³/GM)</span> (Kepler’s third law). Higher orbits are slower. At 35,786 km T equals one sidereal day (23 h 56 min), so geostationary satellites (TV, weather, INSAT/GSAT) stay fixed in the sky.</p>
          </Advanced>
        </>
      }
    />
  )
}
