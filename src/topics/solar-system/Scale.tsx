import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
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
  const { t } = useLang()
  const sunR = SUN_RADIUS_KM * SIZE_SCALE
  const cy = 200
  const placed = SIZE_LAYOUT
  const items: Item[] = [
    { k: 'sun', x: 130 - sunR, y: cy, r: sunR, depth: 40, detail: 9 },
    ...placed.map(({ p, r, cx }): Item => ({ k: 'planet', id: p.id, x: cx, y: cy, r, detail: r > 15 ? 3 : 1 })),
  ]
  return (
    <Stage3D viewBox={VIEW} label={t('Sun and planets drawn to the same size scale', 'சூரியனும் கோள்களும் ஒரே அளவுகோலில்')} items={items} className="w-full">
      {(flat) => (<>
      {flat && <circle cx={130 - sunR} cy={cy} r={sunR} fill="#ffb347" />}
      <text x={22} y={cy + 8} fill="var(--color-space-950)" fontSize={26} fontWeight={800}>{t('Sun', 'சூரியன்')}</text>
      <text x={W - 20} y={H - 16} fill="var(--color-dim)" fontSize={24} textAnchor="end">{t('Only the edge of the Sun fits on screen!', 'சூரியனின் விளிம்பு மட்டுமே திரையில் அடங்குகிறது!')}</text>
      {placed.map(({ p, r, cx }, i) => (
        <g key={p.id}>
          {flat && p.rings && <ellipse cx={cx} cy={cy} rx={r * 2.2} ry={r * 0.5} fill="none" stroke="#cdbb8a" strokeWidth={4} opacity={0.7} />}
          {flat && <circle cx={cx} cy={cy} r={r} fill={p.color} />}
          <text x={cx} y={i % 2 ? cy - 104 : cy + 96} fill="var(--color-star)" fontSize={24} textAnchor="middle">{t(...p.name)}</text>
          <line x1={cx} y1={i % 2 ? cy - 95 : cy + 66} x2={cx} y2={i % 2 ? cy - r - 4 : cy + r + 4} stroke="var(--color-space-600)" />
        </g>
      ))}
      </>)}
    </Stage3D>
  )
}

function DistancesView() {
  const { t } = useLang()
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
    <Stage3D viewBox={VIEW} label={t('Distances of the planets from the Sun to scale', 'சூரியனிலிருந்து கோள்களின் தொலைவு, உண்மை அளவில்')} items={items} className="w-full">
      {(flat) => (<>
      <text x={x0} y={30} fill="var(--color-dim)" fontSize={24}>{t('Whole Solar System: 0 to 30 AU', 'முழுச் சூரியக் குடும்பம்: 0 முதல் 30 AU வரை')}</text>
      <line x1={x0} y1={110} x2={W - 40} y2={110} stroke="var(--color-space-600)" />
      {flat && <circle cx={x0} cy={110} r={9} fill="var(--color-sun)" />}
      {PLANETS.map((p, i) => {
        const x = x0 + p.au * s
        const up = i >= 4 ? i % 2 === 0 : false
        return (
          <g key={p.id}>
            {flat && <circle cx={x} cy={110} r={6} fill={p.color} />}
            {i >= 4 && <text x={Math.min(x, W - 64)} y={up ? 85 : 150} fill="var(--color-star)" fontSize={24} textAnchor="middle">{t(...p.name)}</text>}
          </g>
        )
      })}
      <text x={x0 + 1.5 * s} y={192} fill="var(--color-dim)" fontSize={24} textAnchor="start">{t('← the four rocky planets are squashed in here', '← நான்கு பாறைக் கோள்களும் இங்கே நெருக்கமாக உள்ளன')}</text>
      <rect x={x0 - 12} y={95} width={1.6 * s + 24} height={30} fill="none" stroke="var(--color-nebula)" strokeDasharray="4 4" rx={6} />
      <path d={`M ${x0 - 12} 125 L ${x0 - 12} 250 M ${x0 + 1.6 * s + 12} 125 L ${W - 28} 250`} stroke="var(--color-nebula)" strokeOpacity={0.4} strokeDasharray="4 4" />

      <text x={x0} y={242} fill="var(--color-nebula)" fontSize={24}>{t('Zoomed in on the inner Solar System: 0 to 1.6 AU', 'உள் சூரியக் குடும்பம், பெரிதாக்கி: 0 முதல் 1.6 AU வரை')}</text>
      <line x1={x0} y1={320} x2={W - 40} y2={320} stroke="var(--color-space-600)" />
      {flat && <circle cx={x0} cy={320} r={12} fill="var(--color-sun)" />}
      {PLANETS.slice(0, 4).map((p) => {
        const x = x0 + p.au * zs
        return (
          <g key={p.id}>
            {flat && <circle cx={x} cy={320} r={7} fill={p.color} />}
            <text x={x} y={356} fill="var(--color-star)" fontSize={24} textAnchor="middle">{t(...p.name)}</text>
            <text x={x} y={386} fill="var(--color-dim)" fontSize={24} textAnchor="middle">{p.au} AU</text>
          </g>
        )
      })}
      <text x={W - 40} y={H - 6} fill="var(--color-dim)" fontSize={24} textAnchor="end">{t('Dots are not to size scale', 'புள்ளிகளின் அளவு உண்மை அளவல்ல')}</text>
      </>)}
    </Stage3D>
  )
}

// "If the Sun were a 22 cm football…"
const MODEL_SCALE = 0.22 / (2 * SUN_RADIUS_KM) // metres per km
const AU_KM = 149_597_871

function fmtSize(km: number) {
  const mm = km * 2 * MODEL_SCALE * 1000
  return mm < 10 ? bi(`${mm.toFixed(1)} mm`, `${mm.toFixed(1)} மி.மீ`) : bi(`${(mm / 10).toFixed(1)} cm`, `${(mm / 10).toFixed(1)} செ.மீ`)
}
function fmtDist(au: number) {
  const m = au * AU_KM * MODEL_SCALE
  return m < 1000 ? bi(`${Math.round(m)} m`, `${Math.round(m)} மீ`) : bi(`${(m / 1000).toFixed(2)} km`, `${(m / 1000).toFixed(2)} கி.மீ`)
}

export function ScaleSlide() {
  const { lang, t } = useLang()
  const [mode, setMode] = useState<'sizes' | 'distances'>('sizes')
  return (
    <DemoSlide
      kicker="The Solar System · 2"
      title={t('How big, how far? The true scale', 'எவ்வளவு பெரிது, எவ்வளவு தூரம்?')}
      lead={
        mode === 'sizes'
          ? t('Here every body is drawn to the same scale. The Sun is about 109 times wider than Earth.', 'இங்கே எல்லாம் ஒரே அளவுகோலில் வரையப்பட்டுள்ளன. சூரியன் பூமியை விடச் சுமார் 109 மடங்கு அகலம்.')
          : t('Here distances are to scale. The Solar System is mostly empty space!', 'இங்கே தொலைவுகள் உண்மை அளவில் உள்ளன. சூரியக் குடும்பம் பெரும்பாலும் வெற்றிடமே!')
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
              label={t('Show to scale', 'உண்மை அளவில் காட்டு')}
              value={mode}
              onChange={setMode}
              options={[
                { value: 'sizes', label: t('Sizes', 'அளவுகள்') },
                { value: 'distances', label: t('Distances', 'தொலைவுகள்') },
              ]}
            />
          </Panel>
          <Panel>
            <h2 className="mb-1 text-lg font-semibold">{t('If the Sun were a football (22 cm)…', 'சூரியன் ஒரு கால்பந்து (22 செ.மீ) என்றால்…')}</h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-dim">
                  <th className="py-1 font-medium">{t('Planet', 'கோள்')}</th>
                  <th className="py-1 font-medium">{t('Size', 'அளவு')}</th>
                  <th className="py-1 text-right font-medium">{t('Distance', 'தொலைவு')}</th>
                </tr>
              </thead>
              <tbody>
                {PLANETS.map((p) => (
                  <tr key={p.id} className="border-t border-space-700">
                    <td className="py-1"><span className="mr-2 inline-block h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />{t(...p.name)}</td>
                    <td className="py-1 tabular-nums">{t(...fmtSize(p.radiusKm))}</td>
                    <td className="py-1 text-right tabular-nums">{t(...fmtDist(p.au))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
          <BasicOnly>
            <p className="text-dim">{t('Earth would be a 2 mm peppercorn about 24 m away from the football: a bit longer than a cricket pitch.', 'பூமி, கால்பந்திலிருந்து 24 மீ தள்ளி இருக்கும் 2 மி.மீ மிளகு: கிரிக்கெட் ஆடுகளத்தை விடச் சற்று நீளமான தூரம்.')}</p>
          </BasicOnly>
          <Advanced title={t('Light travel times', 'ஒளி பயணிக்கும் நேரம்')}>
            <p>
              {lang === 'ta' ? <>1 <Term id="au">AU</Term> தூரம் செல்ல ஒளிக்குச் சுமார் 8.3 நிமிடம் ஆகும். சூரிய ஒளி வியாழனை சுமார் 43 நிமிடத்திலும் நெப்டியூனைச் சுமார் 4.2 மணியிலும் அடைகிறது. இந்தக் கால்பந்து அளவில் மிக அருகிலுள்ள விண்மீன் சுமார் 6,300 கி.மீ தொலைவில் இருக்கும்.</> : <>1 <Term id="au">AU</Term> takes light about 8.3 minutes. Sunlight reaches Jupiter in ~43 min and Neptune in ~4.2
              hours. The nearest star at this football scale would be about 6,300 km away.</>}
            </p>
          </Advanced>
        </>
      }
    />
  )
}
