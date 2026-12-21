import { useState } from 'react'
import { PlayButton, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import { length } from '../../lib/format'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const W = 640
const H = 400
const VIEW = [0, 0, W, H] as const
const C = 2.998e8
const YEAR = 3.156e7
const Z_MIN = 0.55
const Z_MAX = 27.4

type Kind = 'person' | 'mountain' | 'dome' | 'body' | 'region' | 'galaxy'
/** `beside`: drawn next to that object for a size comparison, rather than centred. */
type Obj = { name: string; size: number; kind: Kind; color: string; fact: string; beside?: string }

/** Sizes are diameters (or heights) in metres. */
const OBJECTS: Obj[] = [
  { name: 'You', size: 1.7, kind: 'person', color: '#fbbf24', fact: 'About 1.7 m tall. Every step on this slide makes the view 10 times wider.' },
  { name: 'Taj Mahal', size: 73, kind: 'dome', color: '#e5e7eb', fact: 'About 73 m tall: roughly 40 people standing on each other.' },
  { name: 'Mount Everest', size: 8849, kind: 'mountain', color: '#94a3b8', fact: 'The highest mountain: 8.8 km above sea level. Planes fly just above it.' },
  { name: 'Moon', size: 3.474e6, kind: 'body', color: '#d1d5db', fact: 'The Moon is about a quarter the width of Earth: roughly the width of Australia. (Here it is drawn beside Earth; really it is 30 Earth-widths away.)', beside: 'Earth' },
  { name: 'Earth', size: 1.274e7, kind: 'body', color: '#3b82f6', fact: 'Earth is 12,742 km across. Light could go around it 7 times in one second.' },
  { name: 'Moon’s orbit', size: 7.69e8, kind: 'region', color: '#d1d5db', fact: 'The Moon is 384,000 km away: about 30 Earths lined up.' },
  { name: 'Sun', size: 1.39e9, kind: 'body', color: '#fbbf24', fact: 'The Sun is 109 Earths wide: the Moon’s whole orbit would fit inside it! Over a million Earths could fit inside the Sun.' },
  { name: 'Earth’s orbit', size: 2.99e11, kind: 'region', color: '#3b82f6', fact: 'Earth orbits 150 million km from the Sun (1 AU). Sunlight takes 8 minutes to reach us.' },
  { name: 'Neptune’s orbit', size: 9e12, kind: 'region', color: '#60a5fa', fact: 'The planets end at Neptune, 30 AU out. Light takes 4 hours to get there.' },
  { name: 'Oort Cloud', size: 3e16, kind: 'region', color: '#a5b4fc', fact: 'A huge shell of icy comets, perhaps 1.5 light-years out. The edge of the Sun’s family.' },
  { name: 'Nearest stars', size: 1.6e17, kind: 'region', color: '#fde68a', fact: 'Proxima Centauri is 4.2 light-years away. Our fastest probe would need ~70,000 years.' },
  { name: 'Milky Way', size: 9.5e20, kind: 'galaxy', color: '#c4b5fd', fact: 'Our galaxy: about 100,000 light-years across, with 100–400 billion stars.' },
  { name: 'Local Group', size: 9.5e22, kind: 'region', color: '#f0abfc', fact: 'The Milky Way, Andromeda and ~80 smaller galaxies, about 10 million light-years across.' },
  { name: 'Laniakea Supercluster', size: 4.9e24, kind: 'region', color: '#fca5a5', fact: '“Immeasurable heaven”: about 100,000 galaxies flowing together, 500 million light-years across.' },
  { name: 'Observable Universe', size: 8.8e26, kind: 'region', color: '#fb923c', fact: '93 billion light-years across: as far as light has had time to reach us since the Big Bang.' },
]

const isSolid = (o: Obj) => o.kind !== 'region'

function Shape({ o, r, dx = 0 }: { o: Obj; r: number; dx?: number }) {
  const cx = W / 2 + dx
  const cy = H / 2
  switch (o.kind) {
    case 'person':
      return (
        <g stroke={o.color} strokeWidth={Math.max(1, r * 0.08)} strokeLinecap="round" fill="none">
          <circle cx={cx} cy={cy - r * 0.8} r={r * 0.17} fill={o.color} />
          <line x1={cx} y1={cy - r * 0.6} x2={cx} y2={cy + r * 0.2} />
          <line x1={cx} y1={cy + r * 0.2} x2={cx - r * 0.25} y2={cy + r} />
          <line x1={cx} y1={cy + r * 0.2} x2={cx + r * 0.25} y2={cy + r} />
          <line x1={cx - r * 0.4} y1={cy - r * 0.3} x2={cx + r * 0.4} y2={cy - r * 0.3} />
        </g>
      )
    case 'dome':
      return (
        <g fill={o.color} opacity={0.9}>
          <rect x={cx - r * 0.9} y={cy - r * 0.1} width={r * 1.8} height={r * 1.1} />
          <circle cx={cx} cy={cy - r * 0.35} r={r * 0.45} />
          <rect x={cx - r * 0.03} y={cy - r} width={r * 0.06} height={r * 0.25} />
          {[-1.15, 1.15].map((k) => <rect key={k} x={cx + k * r - r * 0.04} y={cy - r * 0.6} width={r * 0.08} height={r * 1.6} />)}
        </g>
      )
    case 'mountain':
      return (
        <g>
          <path d={`M ${cx - r * 1.8} ${cy + r} L ${cx} ${cy - r} L ${cx + r * 1.8} ${cy + r} Z`} fill={o.color} />
          <path d={`M ${cx - r * 0.45} ${cy - r * 0.5} L ${cx} ${cy - r} L ${cx + r * 0.45} ${cy - r * 0.5} Z`} fill="#fff" />
        </g>
      )
    case 'galaxy':
      return (
        <g>
          <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.92} fill="url(#p10-gal)" />
          {[0, 1].map((k) => (
            <path key={k} d={`M ${cx} ${cy} ${Array.from({ length: 40 }, (_, i) => { const t = i / 39; const a = k * Math.PI + t * 5; return `L ${cx + Math.cos(a) * r * t * 0.95} ${cy + Math.sin(a) * r * t * 0.85}` }).join(' ')}`} fill="none" stroke="#e9d5ff" strokeOpacity={0.35} strokeWidth={Math.max(1, r * 0.08)} strokeLinecap="round" />
          ))}
          <circle cx={cx} cy={cy} r={r * 0.12} fill="#fde68a" opacity={0.8} />
        </g>
      )
    case 'body':
      return <circle cx={cx} cy={cy} r={r} fill={o.color} />
    case 'region':
      return (
        <g>
          <circle cx={cx} cy={cy} r={r} fill={o.color} fillOpacity={0.06} stroke="#03040b" strokeOpacity={0.6} strokeWidth={5} />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={o.color} strokeWidth={2.5} strokeDasharray="6 5" />
        </g>
      )
  }
}

/** The 3D version of an object; orbits and regions stay as drawings. */
function solid(o: Obj, r: number, dx: number, z: number): Item | null {
  const x = W / 2 + dx
  const y = H / 2
  switch (o.kind) {
    case 'person':
      return { k: 'person', x, y: y + r, h: r * 2, color: o.color, z }
    case 'dome':
      return { k: 'taj', x, y: y + r, h: r * 2, z }
    case 'mountain':
      return { k: 'cone', x, y: y + r, r: r * 1.8, h: r * 2, color: o.color, z, snow: true }
    case 'body': {
      const at = { x, y, r, z, depth: 40 }
      if (o.name === 'Sun') return { k: 'sun', ...at, detail: r > 60 ? 4 : 1 }
      return o.name === 'Earth' ? { k: 'earth', ...at, detail: r > 40 ? 5 : 2 } : { k: 'moon', ...at }
    }
    case 'galaxy':
      return { k: 'galaxy', type: 'MilkyWay', x, y, r, z, depth: 40, pitch: 67 }
    default:
      return null
  }
}

function fmtLightTime(m: number) {
  const s = m / C
  if (s < 1e-6) return `${(s * 1e9).toPrecision(2)} nanoseconds`
  if (s < 1e-3) return `${(s * 1e6).toPrecision(2)} microseconds`
  if (s < 1) return `${(s * 1000).toPrecision(2)} milliseconds`
  if (s < 120) return `${s.toPrecision(2)} seconds`
  if (s < 7200) return `${Math.round(s / 60)} minutes`
  if (s < 86400 * 2) return `${Math.round(s / 3600)} hours`
  if (s < YEAR) return `${Math.round(s / 86400)} days`
  const y = s / YEAR
  if (y < 1e6) return `${y.toLocaleString(undefined, { maximumSignificantDigits: 2 })} years`
  if (y < 1e9) return `${Math.round(y / 1e6)} million years`
  return `${(y / 1e9).toFixed(0)} billion years`
}

export function PowersOfTenSlide() {
  const [z, setZ] = useState(Z_MIN)
  const [playing, setPlaying] = useState(false)
  usePlayLoop(playing, (dt) => {
    const n = Math.min(Z_MAX, z + dt * 1.1)
    setZ(n)
    if (n >= Z_MAX) setPlaying(false)
  })

  const view = 10 ** z // metres across the picture
  const px = (m: number) => (m / 2 / view) * W
  const offset = (o: Obj) => {
    const host = o.beside && OBJECTS.find((b) => b.name === o.beside)
    return host ? px(host.size) + px(o.size) + 12 : 0
  }
  const visible = OBJECTS.filter((o) => px(o.size) > 2 && px(o.size) < W * 3)
  // The "star" of the moment: the object whose size best fills the view
  const featured = OBJECTS.reduce((best, o) => (Math.abs(Math.log10(o.size / (view * 0.4))) < Math.abs(Math.log10(best.size / (view * 0.4))) ? o : best))
  // Biggest first, so smaller things are drawn on top
  const drawOrder = [...visible].sort((a, b) => b.size - a.size)

  const items: Item[] = drawOrder.flatMap((o, i) => solid(o, px(o.size), offset(o), i * 45) ?? [])

  return (
    <DemoSlide
      notesBeside
      kicker="Scale of the Universe"
      title="Powers of ten"
      lead={<>Start with yourself and zoom out. Each step on the slider makes the picture <strong className="text-star">10 times wider</strong>. Distances soon become so large we measure them in <Term id="light-year">light-years</Term>.</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-[#03040b] p-3">
          <Stage3D
            viewBox={VIEW}
            className="w-full"
            label={`View ${length(view)} wide, showing ${featured.name}`}
            items={items}
            under={
            <defs>
              <radialGradient id="p10-gal"><stop offset="0%" stopColor="#c4b5fd" stopOpacity={0.55} /><stop offset="100%" stopColor="#c4b5fd" stopOpacity={0} /></radialGradient>
            </defs>
            }
          >
            {(flat) => (<>
              {flat && drawOrder.filter(isSolid).map((o) => <Shape key={o.name} o={o} r={px(o.size)} dx={offset(o)} />)}
              {/* Orbits go on top, so a bigger body behind them cannot hide them */}
              {drawOrder.filter((o) => o.kind === 'region').map((o) => <Shape key={o.name} o={o} r={px(o.size)} dx={offset(o)} />)}
              {visible.map((o) => {
                const r = px(o.size)
                const big = r > H / 2 - 30
                if (r < 6 || (big && o !== featured) || r > W) return null
                const below = o.kind === 'person' || o.kind === 'dome' || o.kind === 'mountain'
                const y = big ? 28 : below ? H / 2 + r + 22 : H / 2 - r - 10
                return (
                  <text key={o.name} x={big ? 16 : W / 2 + offset(o)} y={y} fill={o.color} fontSize={o === featured ? 20 : 18} fontWeight={o === featured ? 700 : 500} textAnchor={big ? 'start' : 'middle'} stroke="#03040b" strokeWidth={4} paintOrder="stroke">
                    {o.name}
                  </text>
                )
              })}
            {/* Scale bar: a tenth of the width */}
            <line x1={20} y1={H - 20} x2={20 + W / 10} y2={H - 20} stroke="#fff" strokeWidth={2} />
            <line x1={20} y1={H - 26} x2={20} y2={H - 14} stroke="#fff" strokeWidth={2} />
            <line x1={20 + W / 10} y1={H - 26} x2={20 + W / 10} y2={H - 14} stroke="#fff" strokeWidth={2} />
            <text x={20 + W / 10 + 8} y={H - 14} fill="#fff" fontSize={18}>{length(view / 10)}</text>
            </>)}
          </Stage3D>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <Stat label="Width of view" value={length(view)} hint={<>10<sup>{z.toFixed(1)}</sup> metres</>} />
              <PlayButton playing={playing} onToggle={() => { if (z >= Z_MAX) setZ(Z_MIN); setPlaying((p) => !p) }} />
            </div>
            <Slider label="Zoom out" value={z} min={Z_MIN} max={Z_MAX} step={0.05} onChange={(v) => { setPlaying(false); setZ(v) }} display={`×10^${Math.floor(z)}`} accent="#fb923c" />
          </Panel>
          <Callout color={featured.color}>{featured.name}</Callout>
          <Panel>
            <p className="text-dim">{featured.fact}</p>
            <p className="mt-2 text-sm text-dim">Light takes <span className="text-star">{fmtLightTime(featured.size)}</span> to cross it.</p>
          </Panel>
          <BasicOnly>
            <Panel>
              <p className="text-dim">Try it: shout out the name of each object before it appears. The jump from the Solar System to the nearest star is the biggest surprise: space is mostly empty.</p>
            </Panel>
          </BasicOnly>
          <Advanced title="Why 93 billion, not 27.6?">
            <p>The Universe is 13.8 billion years old, yet the edge of what we can see is ~46 billion light-years away in every direction. While the oldest light was travelling to us, space kept expanding, carrying its source much farther away. From you to the edge of the observable Universe is a factor of about 10<sup>27</sup>: a billion billion billion.</p>
          </Advanced>
        </>
      }
    />
  )
}
