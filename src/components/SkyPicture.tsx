import type { ReactNode } from 'react'
import { PLANET_NAMES } from '../data/planetNames'
import { BRIGHT_STARS } from '../data/stars'
import { useLang } from '../hooks/useLang'
import { NAKED_EYE, bodySpot, clock, compass, moonLook, starSpot, type PlanetName } from '../lib/sky'
import { HORIZON, VIEW, at, inView, type SkyTarget } from '../lib/skyView'
import { CONSTELLATIONS } from '../topics/night-sky/catalog'
import type { Item } from './lowpoly/items'
import { Stage3D } from './lowpoly/Stage3D'

/** A small Big Temple tower, palms and a class of watchers along the horizon. */
const TOWER = '#8a6f86'
const LAND: Item[] = [
  { k: 'ground', y: 592, horizon: HORIZON, colors: ['#2f2848', '#191531'] },
  ...[[84, 20], [70, 13], [60, 12], [50, 12], [41, 11], [32, 11], [23, 10]].map(([w, h], i, all): Item => ({ k: 'box', x: 846 - w / 2, y: 572 - all.slice(0, i + 1).reduce((s, r) => s + r[1], 0), w, h, color: i % 2 ? TOWER : '#6f5874', z: -20 })),
  { k: 'ball', x: 846, y: 478, r: 9, color: '#c79a5b', z: -10 },
  { k: 'palm', x: 74, y: 590, h: 96 },
  { k: 'palm', x: 118, y: 580, h: 62, z: -30 },
  { k: 'person', x: 372, y: 580, h: 30, color: '#6ec3ff' },
  { k: 'person', x: 398, y: 583, h: 38, color: '#f47721' },
  { k: 'person', x: 425, y: 580, h: 28, color: '#4ade9b' },
]
const SIZE: Record<PlanetName, number> = { mercury: 6, venus: 10, mars: 8, jupiter: 12, saturn: 9 }

type Props = {
  ms: number
  facing: number
  /** Ringed in the picture. */
  target?: SkyTarget
  /** Where a meteor shower's streaks spread out from: right ascension and declination. */
  radiant?: readonly [ra: number, dec: number]
  /** A planet left without a name because the Moon is on top of it. */
  unnamed?: PlanetName
  /** Drawn on top, in the same 1000 by 600 picture. */
  children?: ReactNode
}

/** Angle, distance from the radiant and length of each meteor. */
const METEORS = [[200, 95, 120], [245, 130, 90], [292, 90, 70], [335, 120, 140], [20, 100, 95], [62, 80, 70], [165, 190, 130], [130, 85, 80], [350, 300, 110], [222, 290, 100]]

/** The half of the sky over Thanjavur in front of someone facing `facing`, at the moment `ms`. */
export function SkyPicture({ ms, facing, target, radiant, unnamed, children }: Props) {
  const { lang, t } = useLang()
  const sun = bodySpot('sun', ms)
  // 0 in full darkness, 1 when the Sun has just set
  const dusk = Math.max(0, Math.min(1, (sun.alt + 16) / 13))
  const glow = at({ alt: 0, az: sun.az }, facing)

  const planets = NAKED_EYE.map((id) => ({ id, p: at(bodySpot(id, ms), facing) })).filter((o): o is { id: PlanetName; p: [number, number] } => inView(o.p))
  const moonAt = at(bodySpot('moon', ms), facing)
  const moon = inView(moonAt) ? moonAt : null

  // Names: the target and planets first, then the brightest stars wherever there is room
  const names: { x: number; y: number; text: string; main: boolean }[] = []
  const name = (x: number, y: number, text: string, main: boolean) => {
    if (y > HORIZON - 6 || x < 40 || x > 960 || y < 14) return
    if (main || names.every((n) => Math.abs(n.x - x) > 92 || Math.abs(n.y - y) > 22)) names.push({ x, y, text, main })
  }
  const bodies = [
    ...(moon ? [{ p: moon, reach: 24, text: t('Moon', 'நிலா') }] : []),
    ...planets.filter(({ id }) => id !== unnamed).map(({ id, p }) => ({ p, reach: SIZE[id] * (id === 'saturn' ? 2.6 : 1), text: t(...PLANET_NAMES[id]) })),
  ]
  for (const b of bodies) {
    // When two are close together, the upper one's name goes above it
    const crowded = bodies.some((o) => o !== b && Math.abs(o.p[0] - b.p[0]) < 80 && o.p[1] >= b.p[1] && o.p[1] - b.p[1] < 85)
    name(b.p[0], b.p[1] + (crowded ? -b.reach - 15 : b.reach + 27), b.text, true)
  }

  const stars = BRIGHT_STARS.map(([ra, dec, mag, color, en, ta]) => ({ p: at(starSpot(ra, dec, ms), facing), mag, color, en, ta })).filter((s) => inView(s.p) && s.mag < 3.6 - dusk * 3.4)
  for (const s of stars) if (s.en && s.p) name(s.p[0], s.p[1] + 18, lang === 'ta' ? s.ta! : s.en, false)

  const lines = CONSTELLATIONS.flatMap((c) => c.lines.map(([a, b]) => [a, b].map((n) => c.stars.find((s) => s.name === n)!).map((s) => at(starSpot(s.ra * 15, s.dec, ms), facing)))).filter(([a, b]) => inView(a) && inView(b)) as [number, number][][]

  const source = radiant && at(starSpot(radiant[0], radiant[1], ms), facing)
  const spot = target === undefined ? null : target === 'moon' ? moon : planets.find((o) => o.id === target)?.p
  const items: Item[] = [
    ...planets.map(({ id, p }): Item => ({ k: 'planet', id, x: p[0], y: p[1], r: SIZE[id], z: -200, detail: 1 })),
    ...(moon ? [{ k: 'moon', x: moon[0], y: moon[1], r: 24, z: -200, detail: 2, night: 0.12, ...moonLook(ms, facing) } satisfies Item] : []),
    ...LAND,
  ]
  return (
    <Stage3D
      viewBox={VIEW}
      lift={0}
      className="w-full rounded-xl"
      label={t(`The sky over Thanjavur facing ${compass(facing)[0]} at ${clock(ms, 'en')}`, `${clock(ms, 'ta')} மணிக்கு ${compass(facing)[1]} நோக்கிய தஞ்சாவூர் வானம்`)}
      items={items}
      under={
        <>
          <defs>
            <clipPath id="above-land"><rect width={1000} height={HORIZON} /></clipPath>
            <linearGradient id="night-air" x1={0} y1={0} x2={0} y2={1}>
              <stop offset="0%" stopColor="#060818" />
              <stop offset="100%" stopColor="#1a2148" />
            </linearGradient>
            <radialGradient id="dusk-air">
              <stop offset="0%" stopColor="#ff9a4d" stopOpacity={0.85} />
              <stop offset="35%" stopColor="#c0587a" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#3a4a9a" stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect width={1000} height={600} fill="url(#night-air)" />
          <rect width={1000} height={600} fill="#33438c" opacity={dusk * 0.55} />
          {glow && <ellipse cx={glow[0]} cy={HORIZON} rx={620} ry={330} fill="url(#dusk-air)" opacity={dusk} />}
          <g stroke="#8d9be0" strokeWidth={1.2} opacity={0.45 * Math.max(0, 1 - dusk * 2.5)}>
            {lines.map(([a, b], i) => <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />)}
          </g>
          {stars.map((s, i) => <circle key={i} cx={s.p![0]} cy={s.p![1]} r={Math.max(1.5, 5.4 - s.mag * 1.12)} fill={s.color} />)}
        </>
      }
    >
      {(flat) => (
        <>
          {flat && <rect y={HORIZON} width={1000} height={60} fill="#221c3c" />}
          {flat && moon && <circle cx={moon[0]} cy={moon[1]} r={24} fill="#c9cad4" />}
          {flat && planets.map(({ id, p }) => <circle key={id} cx={p[0]} cy={p[1]} r={SIZE[id]} fill="#f0d9a8" />)}
          {source && (
            <g clipPath="url(#above-land)">
              {METEORS.map(([a, from, long]) => {
                const [c, s] = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)]
                return <path key={a} d={`M${source[0] + c * from} ${source[1] + s * from}L${source[0] + c * (from + long) - s * 2.2} ${source[1] + s * (from + long) + c * 2.2}L${source[0] + c * (from + long) + s * 2.2} ${source[1] + s * (from + long) - c * 2.2}Z`} fill="#dff3ff" opacity={0.9} />
              })}
            </g>
          )}
          {spot && target && <circle cx={spot[0]} cy={spot[1]} r={target === 'moon' ? 33 : SIZE[target] * (target === 'saturn' ? 2.6 : 1) + 9} fill="none" stroke="var(--color-tasc)" strokeWidth={2.2} />}
          <g textAnchor="middle" stroke="#0a0d22" strokeWidth={4} paintOrder="stroke" strokeLinejoin="round">
            {names.map((n) => <text key={n.text} x={n.x} y={n.y} fontSize={n.main ? 18 : 14} fontWeight={n.main ? 700 : 500} fill={n.main ? '#fff' : '#c3c8e6'}>{n.text}</text>)}
            {[-90, -45, 0, 45, 90].map((d) => (
              <text key={d} x={500 + (at({ alt: 0, az: facing + d }, facing)![0] - 500) * (Math.abs(d) === 90 ? 0.93 : 1)} y={584} fontSize={d ? 16 : 20} fontWeight={700} fill={d ? '#c3c8e6' : '#fff'}>{t(...compass(facing + d))}</text>
            ))}
          </g>
          {children}
        </>
      )}
    </Stage3D>
  )
}
