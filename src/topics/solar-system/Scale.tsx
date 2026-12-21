import { useState } from 'react'
import { Segmented } from '../../components/Controls'
import { DemoSlide, Panel } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { PLANETS, SUN_RADIUS_KM } from './planets'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const W = 1000
const H = 440
const VIEW = [0, 0, W, H] as const

const SIZE_SCALE = 62 / 69_911 // px per km: Jupiter gets a 62 px radius

/** Planets laid out left to right with a fixed gap, leaving room for Saturn's rings. */
const SIZE_LAYOUT = PLANETS.reduce<{ items: { p: (typeof PLANETS)[number]; r: number; cx: number }[]; next: number }>(
  (acc, p) => {
    const r = Math.max(p.radiusKm * SIZE_SCALE, 1.5)
    const half = p.rings ? r * 2.2 : r
    const cx = acc.next + half
    return { items: [...acc.items, { p, r, cx }], next: cx + half + 44 }
  },
  { items: [], next: 170 },
).items

function SizesView() {
  const sunR = SUN_RADIUS_KM * SIZE_SCALE
  const cy = 200
  const placed = SIZE_LAYOUT
  const items: Item[] = [
    { k: 'sun', x: 130 - sunR, y: cy, r: sunR, depth: 40, detail: 9 },
    ...placed.map(({ p, r, cx }): Item => ({ k: 'planet', id: p.id, x: cx, y: cy, r, detail: r > 15 ? 3 : 1 })),
  ]
  return (
    <Stage3D viewBox={VIEW} label="Sun and planets drawn to the same size scale" items={items} className="w-full">
      {(flat) => (<>
      {flat && <circle cx={130 - sunR} cy={cy} r={sunR} fill="#ffb347" />}
      <text x={22} y={cy + 8} fill="var(--color-space-950)" fontSize={26} fontWeight={800}>Sun</text>
      <text x={W - 20} y={H - 16} fill="var(--color-dim)" fontSize={24} textAnchor="end">Only the edge of the Sun fits on screen!</text>
      {placed.map(({ p, r, cx }, i) => (
        <g key={p.id}>
          {flat && p.rings && <ellipse cx={cx} cy={cy} rx={r * 2.2} ry={r * 0.5} fill="none" stroke="#cdbb8a" strokeWidth={4} opacity={0.7} />}
          {flat && <circle cx={cx} cy={cy} r={r} fill={p.color} />}
          <text x={cx} y={i % 2 ? cy - 104 : cy + 96} fill="var(--color-star)" fontSize={24} textAnchor="middle">{p.name}</text>
          <line x1={cx} y1={i % 2 ? cy - 95 : cy + 66} x2={cx} y2={i % 2 ? cy - r - 4 : cy + r + 4} stroke="var(--color-space-600)" />
        </g>
      ))}
      </>)}
    </Stage3D>
  )
}

function DistancesView() {
  const x0 = 40
  const s = (W - 80) / 30.07 // px per AU
  const zs = (W - 80) / 1.6 // inner-planet zoom
  const items: Item[] = [
    { k: 'sun', x: x0, y: 110, r: 14 },
    { k: 'sun', x: x0, y: 320, r: 22 },
    ...PLANETS.map((p, i): Item => ({ k: 'planet', id: p.id, x: x0 + p.au * s, y: 110, r: i < 4 ? 6 : 10 })),
    ...PLANETS.slice(0, 4).map((p): Item => ({ k: 'planet', id: p.id, x: x0 + p.au * zs, y: 320, r: 13 })),
  ]
  return (
    <Stage3D viewBox={VIEW} label="Distances of the planets from the Sun to scale" items={items} className="w-full">
      {(flat) => (<>
      <text x={x0} y={30} fill="var(--color-dim)" fontSize={24}>Whole Solar System: 0 to 30 AU</text>
      <line x1={x0} y1={110} x2={W - 40} y2={110} stroke="var(--color-space-600)" />
      {flat && <circle cx={x0} cy={110} r={9} fill="var(--color-sun)" />}
      {PLANETS.map((p, i) => {
        const x = x0 + p.au * s
        const up = i >= 4 ? i % 2 === 0 : false
        return (
          <g key={p.id}>
            {flat && <circle cx={x} cy={110} r={6} fill={p.color} />}
            {i >= 4 && <text x={Math.min(x, W - 50)} y={up ? 85 : 150} fill="var(--color-star)" fontSize={24} textAnchor="middle">{p.name}</text>}
          </g>
        )
      })}
      <text x={x0 + 1.5 * s} y={192} fill="var(--color-dim)" fontSize={24} textAnchor="start">← the four rocky planets are squashed in here</text>
      <rect x={x0 - 12} y={95} width={1.6 * s + 24} height={30} fill="none" stroke="var(--color-nebula)" strokeDasharray="4 4" rx={6} />
      <path d={`M ${x0 - 12} 125 L ${x0 - 12} 250 M ${x0 + 1.6 * s + 12} 125 L ${W - 28} 250`} stroke="var(--color-nebula)" strokeOpacity={0.4} strokeDasharray="4 4" />

      <text x={x0} y={242} fill="var(--color-nebula)" fontSize={24}>Zoomed in on the inner Solar System: 0 to 1.6 AU</text>
      <line x1={x0} y1={320} x2={W - 40} y2={320} stroke="var(--color-space-600)" />
      {flat && <circle cx={x0} cy={320} r={12} fill="var(--color-sun)" />}
      {PLANETS.slice(0, 4).map((p) => {
        const x = x0 + p.au * zs
        return (
          <g key={p.id}>
            {flat && <circle cx={x} cy={320} r={7} fill={p.color} />}
            <text x={x} y={356} fill="var(--color-star)" fontSize={24} textAnchor="middle">{p.name}</text>
            <text x={x} y={386} fill="var(--color-dim)" fontSize={24} textAnchor="middle">{p.au} AU</text>
          </g>
        )
      })}
      <text x={W - 40} y={H - 6} fill="var(--color-dim)" fontSize={24} textAnchor="end">Dots are not to size scale</text>
      </>)}
    </Stage3D>
  )
}

// "If the Sun were a 22 cm football…"
const MODEL_SCALE = 0.22 / (2 * SUN_RADIUS_KM) // metres per km
const AU_KM = 149_597_871

function fmtSize(km: number) {
  const mm = km * 2 * MODEL_SCALE * 1000
  return mm < 10 ? `${mm.toFixed(1)} mm` : `${(mm / 10).toFixed(1)} cm`
}
function fmtDist(au: number) {
  const m = au * AU_KM * MODEL_SCALE
  return m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(2)} km`
}

export function ScaleSlide() {
  const [mode, setMode] = useState<'sizes' | 'distances'>('sizes')
  return (
    <DemoSlide
      kicker="The Solar System · 2"
      title="How big, how far? The true scale"
      lead={
        mode === 'sizes'
          ? 'Here every body is drawn to the same scale. The Sun is about 109 times wider than Earth.'
          : 'Here distances are to scale. The Solar System is mostly empty space!'
      }
      visual={
        <div className="rounded-2xl border border-space-700 bg-space-950/60 p-2">
          {mode === 'sizes' ? <SizesView /> : <DistancesView />}
        </div>
      }
      panel={
        <>
          <Panel>
            <Segmented
              label="Show to scale"
              value={mode}
              onChange={setMode}
              options={[
                { value: 'sizes', label: 'Sizes' },
                { value: 'distances', label: 'Distances' },
              ]}
            />
          </Panel>
          <Panel>
            <h2 className="mb-1 text-lg font-semibold">If the Sun were a football (22 cm)…</h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-dim">
                  <th className="py-1 font-medium">Planet</th>
                  <th className="py-1 font-medium">Size</th>
                  <th className="py-1 text-right font-medium">Distance</th>
                </tr>
              </thead>
              <tbody>
                {PLANETS.map((p) => (
                  <tr key={p.id} className="border-t border-space-700">
                    <td className="py-1"><span className="mr-2 inline-block h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />{p.name}</td>
                    <td className="py-1 tabular-nums">{fmtSize(p.radiusKm)}</td>
                    <td className="py-1 text-right tabular-nums">{fmtDist(p.au)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
          <BasicOnly>
            <p className="text-dim">Earth would be a 2 mm peppercorn about 24 m away from the football: a bit longer than a cricket pitch.</p>
          </BasicOnly>
          <Advanced title="Light travel times">
            <p>
              1 <Term id="au">AU</Term> takes light about 8.3 minutes. Sunlight reaches Jupiter in ~43 min and Neptune in ~4.2
              hours. The nearest star at this football scale would be about 6,300 km away.
            </p>
          </Advanced>
        </>
      }
    />
  )
}
