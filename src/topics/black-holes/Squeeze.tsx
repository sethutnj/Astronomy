import { useState } from 'react'
import { Segmented, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { length, sci } from '../../lib/format'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const G = 6.674e-11
const C = 2.998e8

const BODIES = {
  earth: {
    name: 'Earth', mass: 5.972e24, radius: 6.371e6, color: '#4f93d8',
    presets: [
      { label: 'Real size', r: 6.371e6 },
      { label: 'A city (10 km)', r: 1e4 },
      { label: 'A marble (9 mm)', r: 0.0089 },
    ],
  },
  sun: {
    name: 'Sun', mass: 1.989e30, radius: 6.957e8, color: '#ffb347',
    presets: [
      { label: 'Real size', r: 6.957e8 },
      { label: 'White dwarf (Earth-sized)', r: 6.371e6 },
      { label: 'Neutron star (12 km)', r: 1.2e4 },
      { label: 'Black hole (3 km)', r: 2950 },
    ],
  },
}
type BodyId = keyof typeof BODIES

const VIEW = [0, 0, 600, 380] as const

export function SqueezeSlide() {
  const [id, setId] = useState<BodyId>('sun')
  const body = BODIES[id]
  const rs = (2 * G * body.mass) / (C * C)
  const logMin = Math.log10(rs * 0.5)
  const logMax = Math.log10(body.radius)
  const [logR, setLogR] = useState(logMax)
  const r = 10 ** Math.min(Math.max(logR, logMin), logMax)
  const isBH = r <= rs
  const vEsc = isBH ? C : Math.sqrt((2 * G * body.mass) / r)
  const density = body.mass / ((4 / 3) * Math.PI * r ** 3) / 1000 // × water
  const frac = (Math.log10(r) - logMin) / (logMax - logMin)
  const px = 12 + 150 * frac
  const rsPx = 12 + 150 * ((Math.log10(rs) - logMin) / (logMax - logMin))

  const status = isBH
    ? { text: 'A black hole! Escape would need more than the speed of light.', color: '#f97316' }
    : vEsc > 0.3 * C
      ? { text: 'Gravity is extreme: escape needs a big fraction of light speed.', color: '#facc15' }
      : { text: 'Squeeze it smaller and gravity at its surface gets stronger.', color: 'var(--color-dim)' }

  const items: Item[] = [
    isBH
      ? { k: 'blackhole', x: 300, y: 190, r: rsPx }
      : id === 'earth'
        ? { k: 'earth', x: 300, y: 190, r: px, detail: px > 60 ? 5 : 2 }
        : r < 1e8 // squeezed far enough, it is a white-hot star core
          ? { k: 'star', type: 'compact', x: 300, y: 190, r: px, color: '#e4edff', detail: 2 }
          : { k: 'sun', x: 300, y: 190, r: px, detail: 2 },
  ]

  return (
    <DemoSlide
      kicker="Black Holes & Exoplanets · 1"
      title="How to make a black hole"
      lead={<>Squeeze a mass into a smaller ball and its surface gravity grows, so its <Term id="escape-velocity">escape velocity</Term> rises. Squeeze it enough and escape would need more than the speed of light: a black hole.</>}
      visual={
        <Stage3D
          viewBox={VIEW}
          maxVh={60}
          className="w-full rounded-2xl border border-space-700 bg-space-950/60"
          label={isBH ? `${body.name} squeezed into a black hole` : `${body.name} squeezed to ${length(r)} across`}
          items={items}
        >
          {(flat) => (<>
          {/* Event horizon size marker */}
          <circle cx={300} cy={190} r={rsPx} fill="none" stroke="#f97316" strokeDasharray="5 5" strokeOpacity={0.8} />
          {flat && <circle cx={300} cy={190} r={isBH ? rsPx : px} fill={isBH ? '#000' : body.color} />}
          <text x={300} y={190 + Math.max(px, isBH ? rsPx * 2.5 : rsPx) + 26} fill="#f97316" fontSize={15} textAnchor="middle">
            dashed circle: event horizon size ({length(2 * rs)} across)
          </text>
          <text x={20} y={30} fill="var(--color-dim)" fontSize={15}>Log scale, so everything fits</text>
          </>)}
        </Stage3D>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <Segmented label="Squeeze" value={id} onChange={(v) => { setId(v); setLogR(Math.log10(BODIES[v].radius)) }} options={[{ value: 'earth', label: 'Earth' }, { value: 'sun', label: 'The Sun' }]} />
            <Slider label="Radius" value={logR} min={logMin} max={logMax} step={0.01} onChange={setLogR} display={length(r)} accent={body.color} />
            <div className="flex flex-wrap gap-1.5">
              {body.presets.map((p) => (
                <button key={p.label} type="button" onClick={() => setLogR(Math.log10(p.r))} className="rounded-full border border-space-600 px-2.5 py-1 text-xs text-dim hover:text-star">{p.label}</button>
              ))}
            </div>
          </Panel>
          <Callout color={status.color}>{status.text}</Callout>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label="Escape speed" value={isBH ? '> light speed' : `${sci(vEsc / 1000)} km/s`} hint={isBH ? 'light cannot escape' : `${Number(((vEsc / C) * 100).toPrecision(2))}% of light speed`} />
            <Stat label="Density" value={`${sci(density)} ×`} hint="water" />
          </Panel>
          <BasicOnly>
            <p className="text-dim">
              Black holes aren't cosmic vacuum cleaners. If the Sun became a black hole of the same mass, Earth would keep orbiting just as before (but in the dark!).
            </p>
          </BasicOnly>
          <Advanced title="Schwarzschild radius">
            <p>Setting escape speed √(2GM/R) equal to c gives the <Term id="event-horizon">event horizon</Term> radius R<sub>s</sub> = 2GM/c².</p>
            <p className="mt-2 font-mono text-star">R<sub>s</sub>({body.name}) = {length(rs)}</p>
            <p className="mt-2">Real black holes form when massive stars collapse, or grow to millions of Suns in galaxy centres. In 2019 the Event Horizon Telescope imaged the shadow of the one in galaxy M87.</p>
          </Advanced>
        </>
      }
    />
  )
}
