import { useState } from 'react'
import { PlayButton, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { More } from '../../components/More'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import { sci } from '../../lib/format'
import { kelvinToCss } from '../stars/physics'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const YEAR = 3.156e7
const AGE = 13.8e9 * YEAR
const LOG_MIN = -36
const LOG_MAX = Math.log10(AGE)

type Epoch = { t: number; name: string; temp: number; text: string }

const EPOCHS: Epoch[] = [
  { t: 1e-36, name: 'Inflation', temp: 1e27, text: 'In a tiny fraction of a second, space swells by an enormous factor, smoothing everything out.' },
  { t: 1e-6, name: 'First particles', temp: 1e13, text: 'Quarks clump together into protons and neutrons in a hot, dense soup.' },
  { t: 180, name: 'First nuclei', temp: 1e9, text: 'In the first few minutes, protons and neutrons fuse into the nuclei of hydrogen and helium.' },
  { t: 380_000 * YEAR, name: 'First atoms: light breaks free', temp: 3000, text: 'Cool enough for electrons to join nuclei. Light can travel freely for the first time; we still see it today as the cosmic microwave background.' },
  { t: 100e6 * YEAR, name: 'Dark ages end: first stars', temp: 60, text: 'Gravity pulls gas into the first giant stars, which light up the Universe.' },
  { t: 400e6 * YEAR, name: 'First galaxies', temp: 30, text: 'Stars gather into small galaxies that merge and grow. JWST sees galaxies from this time.' },
  { t: 9.2e9 * YEAR, name: 'Sun and Earth form', temp: 4, text: 'From the gas and dust of earlier stars, our Solar System forms, 4.6 billion years ago.' },
  { t: AGE, name: 'Today', temp: 2.7, text: 'The Universe is 13.8 billion years old, cold (2.7 K) and still expanding, faster and faster.' },
]

const CALENDAR: { ago: number; name: string }[] = [
  { ago: 13.8e9, name: 'Big Bang' },
  { ago: 13.4e9, name: 'First galaxies' },
  { ago: 4.6e9, name: 'Sun and Earth form' },
  { ago: 3.8e9, name: 'First life on Earth' },
  { ago: 66e6, name: 'Dinosaurs die out' },
  { ago: 300_000, name: 'Modern humans appear' },
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

/** Map a time since the Big Bang (seconds) onto a single calendar year. */
function calendarDate(t: number) {
  const day = (t / AGE) * 365
  let d = Math.floor(day)
  let m = 0
  while (m < 11 && d >= MONTH_DAYS[m]) d -= MONTH_DAYS[m++]
  const minutes = (day % 1) * 24 * 60
  const time = day > 364 ? `, ${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(Math.floor(minutes % 60)).padStart(2, '0')}` : ''
  return `${MONTHS[m]} ${Math.min(d + 1, MONTH_DAYS[m])}${time}`
}

function fmtTime(t: number) {
  if (t < 1e-3) return `${sci(t)} seconds`
  if (t < 60) return `${t.toPrecision(2)} seconds`
  if (t < 3600) return `${Math.round(t / 60)} minutes`
  if (t < YEAR) return `${Math.round(t / 86400)} days`
  const y = t / YEAR
  if (y < 1e6) return `${Math.round(y).toLocaleString()} years`
  if (y < 1e9) return `${Math.round(y / 1e6)} million years`
  return `${(y / 1e9).toFixed(1)} billion years`
}

const xOf = (logT: number) => ((logT - LOG_MIN) / (LOG_MAX - LOG_MIN)) * 640

/** Angle, distance from the centre (0 to 1) and whether it is a bright one. */
const STAR_SPOTS = Array.from({ length: 40 }, (_, i) => [i * 2.4, (((i * 37) % 100) / 100) * 0.8, i % 7 === 0] as const)

const VIEW = [0, 0, 640, 340] as const

export function TimelineSlide() {
  const [logT, setLogT] = useState(Math.log10(380_000 * YEAR))
  const [playing, setPlaying] = useState(false)
  usePlayLoop(playing, (dt) => setLogT((l) => (l >= LOG_MAX ? LOG_MIN : Math.min(LOG_MAX, l + dt * 4))))

  const t = 10 ** logT
  const epoch = [...EPOCHS].reverse().find((e) => e.t <= t * 1.0001) ?? EPOCHS[0]
  const next = EPOCHS[EPOCHS.indexOf(epoch) + 1]
  // Temperature roughly interpolated (log-log) between epochs
  const temp = next ? 10 ** (Math.log10(epoch.temp) + ((logT - Math.log10(epoch.t)) / (Math.log10(next.t) - Math.log10(epoch.t))) * (Math.log10(next.temp) - Math.log10(epoch.temp))) : epoch.temp
  const glow = temp > 3000 ? kelvinToCss(Math.min(temp, 40000)) : `rgba(${Math.round(60 + Math.log10(temp) * 50)},${Math.round(40 + Math.log10(temp) * 30)},90,1)`
  const hasStars = t >= EPOCHS[4].t
  const size = 30 + ((logT - LOG_MIN) / (LOG_MAX - LOG_MIN)) * 110

  const items: Item[] = [
    { k: 'sun', x: 320, y: 130, r: size * 0.88, color: glow, detail: 2 },
    ...(hasStars ? [{ k: 'stars', z: size, color: '#ffffff', pts: STAR_SPOTS.map(([a, r, big]) => [320 + r * size * Math.cos(a), 130 + r * size * Math.sin(a), big ? 4 : 2.2] as const) } as const] : []),
  ]

  return (
    <DemoSlide
      fact="timeline"
      kicker="Cosmology · 1"
      title="The story of the Universe"
      lead={<>Everything began with the <Term id="big-bang">Big Bang</Term> 13.8 billion years ago: not an explosion in space, but space itself starting to expand from a hot, dense state. Drag along time to see what happened.</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-[#03040b] p-4">
          <Stage3D
            viewBox={VIEW}
            className="w-full"
            label={`${epoch.name}: ${fmtTime(t)} after the Big Bang`}
            items={items}
            under={
              <>
                <defs>
                  <radialGradient id="tl-u">
                    <stop offset="60%" stopColor={glow} stopOpacity={0.5} />
                    <stop offset="100%" stopColor={glow} stopOpacity={0} />
                  </radialGradient>
                </defs>
                <circle cx={320} cy={130} r={size * 1.25} fill="url(#tl-u)" />
              </>
            }
          >
            {(flat) => (<>
            {flat && <circle cx={320} cy={130} r={size * 0.88} fill={glow} />}
            {/* Timeline */}
            <line x1={0} y1={290} x2={640} y2={290} stroke="var(--color-space-600)" strokeWidth={2} />
            {EPOCHS.map((e) => {
              const x = xOf(Math.log10(e.t))
              const active = e === epoch
              return (
                <g key={e.name} className="cursor-pointer" onClick={() => { setPlaying(false); setLogT(Math.log10(e.t)) }}>
                  <circle cx={x} cy={290} r={active ? 8 : 5} fill={active ? '#fbbf24' : 'var(--color-dim)'} />
                  <circle cx={x} cy={290} r={14} fill="transparent" />
                </g>
              )
            })}
            <line x1={xOf(logT)} y1={270} x2={xOf(logT)} y2={305} stroke="#fff" strokeWidth={2} />
            <text x={0} y={328} fill="var(--color-dim)" fontSize={19}>Big Bang</text>
            <text x={640} y={328} fill="var(--color-dim)" fontSize={19} textAnchor="end">today</text>
            </>)}
          </Stage3D>
          <p className="text-center text-sm text-dim">Time is stretched: each step along the line is 10× longer than the one before. Click a dot to jump.</p>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-3">
            <div className="flex items-center justify-between">
              <Stat label="Time since the Big Bang" value={fmtTime(t)} />
              <PlayButton playing={playing} onToggle={() => setPlaying((p) => !p)} />
            </div>
            <Slider label="Time" value={logT} min={LOG_MIN} max={LOG_MAX} step={0.05} onChange={(v) => { setPlaying(false); setLogT(v) }} display={fmtTime(t)} accent="#fbbf24" />
          </Panel>
          <Callout color="#fbbf24">{epoch.name}</Callout>
          <Panel>
            <p className="text-dim">{epoch.text}</p>
            <p className="mt-2 text-sm text-dim">Temperature ≈ <span className="text-star">{sci(temp)} K</span></p>
          </Panel>
          <BasicOnly>
            <More title="If the whole story were one year…">
              <ul className="grid gap-x-12 gap-y-3 text-dim sm:grid-cols-2">
                {CALENDAR.map((c) => (
                  <li key={c.name} className="flex justify-between gap-3"><span>{c.name}</span><span className="text-star tabular-nums">{calendarDate(AGE - c.ago * YEAR)}</span></li>
                ))}
              </ul>
              <p className="mt-6 text-dim">All of recorded human history fits in the last ~11 seconds of Dec 31.</p>
            </More>
          </BasicOnly>
          <Advanced title="How do we know?">
            <p>Three big clues: galaxies are all moving apart (Hubble's law), the cosmic microwave background glows at 2.7 K everywhere, and the amounts of hydrogen and helium (~75% : 25% by mass) match Big Bang predictions.</p>
          </Advanced>
        </>
      }
    />
  )
}
