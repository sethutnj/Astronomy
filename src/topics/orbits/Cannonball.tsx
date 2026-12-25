import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import type { Bi } from '../tamil/lib'
import { Term } from '../../components/Term'
import { useMemo, useRef, useState } from 'react'
import { Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const MU = 398_600 // Earth's GM in km³/s²
const R_EARTH = 6371
const H_MOUNTAIN = 500 // km: an impossibly tall mountain, so the cannon is above the air
const R0 = R_EARTH + H_MOUNTAIN
const V_CIRC = Math.sqrt(MU / R0)
const V_ESC = Math.sqrt((2 * MU) / R0)

// Drawing
const CX = 300
const CY = 165
const SCALE = 75 / R_EARTH // px per km
const SIM_SECONDS_PER_REAL = 1500

type Shot = { v: number; points: [number, number][]; dt: number; outcome: Outcome }
type Outcome = { kind: 'crash' | 'orbit' | 'circle' | 'escape'; text: Bi; color: string }

function classify(v: number): Outcome {
  const energy = (v * v) / 2 - MU / R0
  if (energy >= 0) return { kind: 'escape', text: bi('Escape! It leaves Earth forever.', 'தப்பிவிட்டது! பூமிக்கு இனி திரும்பாது.'), color: '#f472b6' }
  const a = -MU / (2 * energy)
  const h = R0 * v
  const e = Math.sqrt(Math.max(0, 1 - (h * h) / (MU * a)))
  const rp = a * (1 - e)
  if (rp < R_EARTH) return { kind: 'crash', text: bi('It falls back to Earth.', 'மீண்டும் பூமியில் விழுகிறது.'), color: '#fb923c' }
  if (Math.abs(v - V_CIRC) < 0.12) return { kind: 'circle', text: bi('A circular orbit! It keeps falling, but always misses.', 'வட்டப் பாதை! விழுந்துகொண்டே இருக்கிறது; தரையைத் தொடுவதில்லை.'), color: 'var(--color-aurora)' }
  return { kind: 'orbit', text: bi('An elliptical orbit: it comes back round to the cannon.', 'நீள்வட்டப் பாதை: சுற்றி மீண்டும் பீரங்கிக்கே வருகிறது.'), color: 'var(--color-earth)' }
}

/** Integrate the cannonball's path (velocity Verlet). */
function simulate(v: number): Shot {
  const dt = 10
  let x = 0
  let y = R0
  let vx = v
  let vy = 0
  const acc = (px: number, py: number) => {
    const r3 = Math.pow(px * px + py * py, 1.5)
    return [(-MU * px) / r3, (-MU * py) / r3]
  }
  let [ax, ay] = acc(x, y)
  const points: [number, number][] = [[x, y]]
  let swept = 0
  let lastAngle = Math.atan2(y, x)
  for (let i = 0; i < 40_000; i++) {
    x += vx * dt + 0.5 * ax * dt * dt
    y += vy * dt + 0.5 * ay * dt * dt
    const [nax, nay] = acc(x, y)
    vx += 0.5 * (ax + nax) * dt
    vy += 0.5 * (ay + nay) * dt
    ax = nax
    ay = nay
    const r = Math.hypot(x, y)
    const ang = Math.atan2(y, x)
    let d = ang - lastAngle
    if (d > Math.PI) d -= 2 * Math.PI
    if (d < -Math.PI) d += 2 * Math.PI
    swept += Math.abs(d)
    lastAngle = ang
    if (r <= R_EARTH) {
      const k = R_EARTH / r
      points.push([x * k, y * k])
      break
    }
    if (i % 3 === 0) points.push([x, y])
    if (swept >= Math.PI * 2 || r > 120_000) break
  }
  return { v, points, dt: dt * 3, outcome: classify(v) }
}

const toScreen = ([x, y]: [number, number]) => [CX + x * SCALE, CY - y * SCALE] as const
const pathOf = (pts: [number, number][]) => pts.map((p, i) => `${i ? 'L' : 'M'} ${toScreen(p).join(' ')}`).join(' ')

const VIEW = [0, 0, 600, 470] as const

export function CannonballSlide() {
  const { lang, t } = useLang()
  const [v, setV] = useState(6)
  const [shots, setShots] = useState<Shot[]>([])
  const [progress, setProgress] = useState(0) // simulated seconds since firing
  const [flying, setFlying] = useState(false)
  const current = shots[shots.length - 1]
  const preview = useMemo(() => classify(v), [v])
  const progressRef = useRef(0)

  usePlayLoop(flying, (dt) => {
    if (!current) return
    const total = current.points.length * current.dt
    progressRef.current = Math.min(progressRef.current + dt * SIM_SECONDS_PER_REAL, total)
    setProgress(progressRef.current)
    if (progressRef.current >= total) setFlying(false)
  })

  const fire = () => {
    setShots((s) => [...s.slice(-4), simulate(v)])
    progressRef.current = 0
    setProgress(0)
    setFlying(true)
  }

  const shownPoints = current ? current.points.slice(0, Math.max(1, Math.floor(progress / current.dt) + 1)) : []
  const ball = shownPoints.length ? toScreen(shownPoints[shownPoints.length - 1]) : toScreen([0, R0])

  const items: Item[] = [
    { k: 'earth', x: CX, y: CY, r: R_EARTH * SCALE, pitch: 0, detail: 4 },
    { k: 'cone', x: CX, y: CY - R_EARTH * SCALE + 5, r: 15, h: (R0 - R_EARTH) * SCALE + 4, color: '#a58a6d', z: 8 },
    { k: 'rod', from: [CX - 5, CY - R0 * SCALE - 1], to: [CX + 11, CY - R0 * SCALE - 1], r: 3.4, color: '#dfe3ee', z: 12 },
    { k: 'ball', x: ball[0], y: ball[1], r: 7, z: 20, color: '#d9dced' },
  ]

  return (
    <DemoSlide
      kicker="Orbits & Gravity · 1"
      title={t("Newton's cannonball: why orbits work", 'நியூட்டனின் பீரங்கிக் குண்டு')}
      lead={<>{lang === 'ta' ? <>மிக உயரமான மலையில் ஒரு பீரங்கியை நியூட்டன் கற்பனை செய்தார். வேகம் கூடக் கூடக் குண்டு தொலைவில் விழும்… ஒரு கட்டத்தில், குண்டு விழும் அளவுக்கே தரையும் வளைந்து விலகும். அப்போது அது தரையைத் தொடாது: அதுவே <Term id="orbit">சுற்றுப்பாதை</Term>!</> : <>Isaac Newton imagined a cannon on a very tall mountain. Fire faster and the ball lands further away… until the ground curves away as fast as the ball falls. Then it never lands: it's in <Term id="orbit">orbit</Term>!</>}</>}
      visual={
        <Stage3D
          viewBox={VIEW}
          maxVh={62}
          className="w-full rounded-2xl border border-space-700 bg-space-950/60"
          label={t(`Cannonball fired at ${v} km/s. ${preview.text[0]}`, `குண்டின் வேகம் ${v} கி.மீ/வி. ${preview.text[1]}`)}
          items={items}
          under={<circle cx={CX} cy={CY} r={R_EARTH * SCALE + 5} fill="rgba(110,195,255,0.18)" />}
        >
          {(flat) => (<>
            {flat && <circle cx={CX} cy={CY} r={R_EARTH * SCALE} fill="#2a6fb0" />}
            {flat && <path d={`M ${CX - 14} ${CY - R_EARTH * SCALE + 2} L ${CX} ${CY - R0 * SCALE} L ${CX + 14} ${CY - R_EARTH * SCALE + 2} Z`} fill="#6b5b4b" />}
            {shots.slice(0, -1).map((s, i) => (
              <path key={i} d={pathOf(s.points)} fill="none" stroke={s.outcome.color} strokeOpacity={0.3} strokeWidth={2} />
            ))}
            {current && <path d={pathOf(shownPoints)} fill="none" stroke={current.outcome.color} strokeWidth={3} />}
            {flat && <circle cx={ball[0]} cy={ball[1]} r={6} fill="#fff" stroke="#000" />}
          <text x={16} y={455} fill="var(--color-dim)" fontSize={18}>{t('Mountain drawn 500 km tall, so the ball is above the air.', 'மலை 500 கி.மீ உயரம்: குண்டு காற்றுக்கு மேலே பறக்கும்.')}</text>
          </>)}
        </Stage3D>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <Slider label={t('Launch speed', 'ஏவும் வேகம்')} value={v} min={0} max={12} step={0.1} onChange={setV} display={t(`${v.toFixed(1)} km/s`, `${v.toFixed(1)} கி.மீ/வி`)} accent="#f472b6" />
            <div className="flex gap-2">
              <button type="button" onClick={fire} className="flex-1 rounded-full bg-sun py-2 font-semibold text-space-950 hover:brightness-110">{t('Fire!', 'சுடு!')}</button>
              <button type="button" onClick={() => { setShots([]); setFlying(false) }} className="rounded-full border border-space-600 px-4 text-sm text-dim hover:text-star">{t('Clear', 'அழி')}</button>
            </div>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {[4, 6.5, V_CIRC, 9.5, 11.5].map((s) => (
                <button key={s} type="button" onClick={() => setV(Math.round(s * 10) / 10)} className="rounded-full border border-space-600 px-2.5 py-1 text-dim hover:text-star">{s.toFixed(1)} {t('km/s', 'கி.மீ/வி')}</button>
              ))}
            </div>
          </Panel>
          <Callout color={(current ?? { outcome: preview }).outcome.color}>{current && !flying ? t(...current.outcome.text) : flying ? t('Flying…', 'பறக்கிறது…') : t(`Prediction: ${preview.text[0]}`, `கணிப்பு: ${preview.text[1]}`)}</Callout>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label={t('Circular orbit speed', 'வட்டப்பாதை வேகம்')} value={t(`${V_CIRC.toFixed(1)} km/s`, `${V_CIRC.toFixed(1)} கி.மீ/வி`)} hint={t('from this height', 'இந்த உயரத்திலிருந்து')} />
            <Stat label={t('Escape speed', 'விடுபடு வேகம்')} value={t(`${V_ESC.toFixed(1)} km/s`, `${V_ESC.toFixed(1)} கி.மீ/வி`)} hint={t('from this height', 'இந்த உயரத்திலிருந்து')} />
          </Panel>
          <BasicOnly>
            <p className="text-dim">{t('An orbit is just falling around something. Astronauts float because they and the station are falling together.', 'சுற்றுவது என்பது ஒன்றைச் சுற்றி விழுந்துகொண்டே இருப்பதுதான். விண்வெளி வீரர்களும் நிலையமும் சேர்ந்தே விழுவதால் அவர்கள் மிதக்கிறார்கள்.')}</p>
          </BasicOnly>
          <Advanced title={t('The two magic speeds', 'இரு முக்கிய வேகங்கள்')}>
            <p>{t('Circular speed v = √(GM/r). Escape speed v = √(2GM/r) = √2 × circular speed.', 'வட்டப்பாதை வேகம் v = √(GM/r). விடுபடு வேகம் v = √(2GM/r) = √2 × வட்டப்பாதை வேகம்.')}</p>
            <p className="mt-2">{t("At Earth's surface (r = 6,371 km): circular ≈ 7.9 km/s, escape ≈ 11.2 km/s. In between, the orbit is an ellipse.", 'பூமியின் மேற்பரப்பில் (r = 6,371 கி.மீ): வட்டப்பாதை ≈ 7.9 கி.மீ/வி, விடுபடு ≈ 11.2 கி.மீ/வி. இடைப்பட்ட வேகங்களில் பாதை நீள்வட்டம்.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
