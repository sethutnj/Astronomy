import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import type { Bi } from '../tamil/lib'
import { useState } from 'react'
import { PlayButton, Segmented, Slider } from '../../components/Controls'
import { DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced } from '../../components/LevelContent'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import { PLANETS } from '../solar-system/planets'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

type Law = '1' | '2' | '3'

const CX = 300
const CY = 210
const A = 210
const SECTORS = 12
const ORBIT_SECONDS = 9

/** Solve Kepler's equation M = E − e·sin E for the eccentric anomaly E. */
function eccentricAnomaly(M: number, e: number) {
  let E = e < 0.8 ? M : Math.PI
  for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E))
  return E
}

function position(M: number, e: number) {
  const b = A * Math.sqrt(1 - e * e)
  const E = eccentricAnomaly(M, e)
  return { x: CX + A * Math.cos(E), y: CY - b * Math.sin(E) }
}

const LAW_TEXT: Record<Law, { title: Bi; text: Bi }> = {
  '1': { title: bi('Law 1: Orbits are ellipses', 'விதி 1: பாதைகள் நீள்வட்டங்கள்'), text: bi('Every planet moves on an ellipse (a stretched circle) with the Sun at one focus, not at the centre. The other focus is empty.', 'ஒவ்வொரு கோளும் நீள்வட்டத்தில் நகர்கிறது. சூரியன் மையத்தில் அல்ல, ஒரு குவியத்தில் உள்ளது. மற்றக் குவியம் காலி.') },
  '2': { title: bi('Law 2: Equal areas in equal times', 'விதி 2: சம நேரத்தில் சம பரப்பு'), text: bi('A line from the Sun to the planet sweeps out equal areas in equal times. So the planet speeds up close to the Sun and slows down far away. Each coloured slice takes the same time.', 'சூரியனையும் கோளையும் இணைக்கும் கோடு சம நேரத்தில் சம பரப்பைக் கடக்கிறது. எனவே கோள் சூரியன் அருகே வேகமாகவும் தொலைவில் மெதுவாகவும் நகரும். ஒவ்வொரு வண்ணத் துண்டுக்கும் ஒரே நேரம்.') },
  '3': { title: bi('Law 3: Bigger orbit, longer year', 'விதி 3: பெரிய பாதை, நீண்ட ஆண்டு'), text: bi('The square of a planet’s year is proportional to the cube of its orbit size: T² = a³ (T in years, a in AU). Far planets are slower and have much further to go.', 'கோளின் ஆண்டின் வர்க்கம், அதன் பாதை அளவின் கனத்துக்கு நேர்விகிதம்: T² = a³ (T ஆண்டுகளில், a AU-இல்). தொலைவுக் கோள்கள் மெதுவானவை; அவற்றின் பாதையும் மிக நீளம்.') },
}

const VIEW = [0, 0, 600, 420] as const

export function KeplerSlide() {
  const { t } = useLang()
  const [law, setLaw] = useState<Law>('2')
  const [e, setE] = useState(0.6)
  const [M, setM] = useState(0)
  const [playing, setPlaying] = useState(true)
  usePlayLoop(playing, (dt) => setM((m) => (m + (dt / ORBIT_SECONDS) * Math.PI * 2) % (Math.PI * 2)))

  const b = A * Math.sqrt(1 - e * e)
  const c = A * e
  const sun = { x: CX + c, y: CY }
  const p = position(M, e)
  const r = Math.hypot(p.x - sun.x, p.y - sun.y) / A // in units of a
  const speed = Math.sqrt(2 / r - 1) // relative to circular speed at r = a
  const sector = Math.floor((M / (Math.PI * 2)) * SECTORS)

  const sectorPath = (k: number) => {
    const pts = Array.from({ length: 21 }, (_, i) => position(((k + i / 20) / SECTORS) * Math.PI * 2, e))
    return `M ${sun.x} ${sun.y} ` + pts.map((q) => `L ${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(' ') + ' Z'
  }

  const items: Item[] = [
    { k: 'sun', x: sun.x, y: sun.y, r: 19 },
    { k: 'earth', x: p.x, y: p.y, r: 15, pitch: 90, tilt: 0, sun: [sun.x - p.x, p.y - sun.y, 0], night: 0.12 },
  ]

  return (
    <DemoSlide
      kicker="Orbits & Gravity · 2"
      title={t("Kepler's three laws of planetary motion", 'கெப்ளரின் மூன்று விதிகள்')}
      lead={<><strong className="text-star">{t(...LAW_TEXT[law].title)}.</strong> {t(...LAW_TEXT[law].text)}</>}
      visual={
        law === '3' ? (
          <div className="rounded-2xl border border-space-700 bg-space-950/60 p-4">
            <table className="w-full text-left tabular-nums">
              <thead className="text-sm text-dim">
                <tr>
                  <th className="py-2 font-medium">{t('Planet', 'கோள்')}</th>
                  <th className="py-2 font-medium">a (AU)</th>
                  <th className="py-2 font-medium">{t('T (years)', 'T (ஆண்டு)')}</th>
                  <th className="py-2 font-medium">a³</th>
                  <th className="py-2 font-medium">T²</th>
                  <th className="py-2 font-medium">T² ÷ a³</th>
                </tr>
              </thead>
              <tbody className="text-lg">
                {PLANETS.map((pl) => {
                  const T = pl.periodDays / 365.25
                  return (
                    <tr key={pl.id} className="border-t border-space-700">
                      <td className="py-1.5"><span className="mr-2 inline-block h-3 w-3 rounded-full" style={{ background: pl.color }} />{t(...pl.name)}</td>
                      <td>{pl.au.toFixed(2)}</td>
                      <td>{T < 10 ? T.toFixed(2) : T.toFixed(1)}</td>
                      <td>{(pl.au ** 3).toPrecision(3)}</td>
                      <td>{(T * T).toPrecision(3)}</td>
                      <td className="font-semibold text-aurora">{((T * T) / pl.au ** 3).toFixed(2)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <p className="mt-3 text-dim">{t('The last column is always ≈ 1, from tiny Mercury to distant Neptune!', 'சிறிய புதன் முதல் தொலைதூர நெப்டியூன் வரை, கடைசி நெடுவரிசை எப்போதும் ≈ 1!')}</p>
          </div>
        ) : (
          <Stage3D
            viewBox={VIEW}
            maxVh={60}
            className="w-full rounded-2xl border border-space-700 bg-space-950/60"
            label={t(`An elliptical orbit with eccentricity ${e.toFixed(2)}`, `மையத்தொலைத்தகவு ${e.toFixed(2)} கொண்ட நீள்வட்டப் பாதை`)}
            items={items}
            under={
              <>
            {law === '2' &&
              Array.from({ length: SECTORS }, (_, k) => (
                <path key={k} d={sectorPath(k)} fill={k % 2 ? '#8b7cf6' : '#38bdf8'} opacity={k === sector ? 0.6 : 0.18} />
              ))}
            <ellipse cx={CX} cy={CY} rx={A} ry={b} fill="none" stroke="var(--color-space-600)" strokeWidth={2} />
            {law === '1' && (
              <g>
                <line x1={sun.x} y1={sun.y} x2={p.x} y2={p.y} stroke="#fbbf24" strokeWidth={2} />
                <line x1={CX - c} y1={CY} x2={p.x} y2={p.y} stroke="#38bdf8" strokeWidth={2} />
                <circle cx={CX - c} cy={CY} r={5} fill="none" stroke="var(--color-dim)" strokeWidth={2} />
                <text x={CX - c} y={CY + 24} fill="var(--color-dim)" fontSize={15} textAnchor="middle">{t('empty focus', 'காலிக் குவியம்')}</text>
                <circle cx={CX} cy={CY} r={3} fill="var(--color-space-600)" />
                <text x={CX} y={CY - 10} fill="var(--color-space-600)" fontSize={14} textAnchor="middle">{t('centre', 'மையம்')}</text>
                <text x={300} y={405} fill="var(--color-dim)" fontSize={15} textAnchor="middle">{t('Yellow + blue lines always add up to the same length', 'மஞ்சள் + நீலக் கோடுகளின் மொத்த நீளம் எப்போதும் ஒன்றே')}</text>
              </g>
            )}
            <circle cx={sun.x} cy={sun.y} r={22} fill="rgba(255,179,71,0.25)" />
              </>
            }
          >
            {(flat) => flat && (<>
            <circle cx={sun.x} cy={sun.y} r={14} fill="#ffb347" />
            <circle cx={p.x} cy={p.y} r={9} fill="var(--color-earth)" stroke="#fff" strokeWidth={2} />
            </>)}
          </Stage3D>
        )
      }
      panel={
        <>
          <Panel className="space-y-4">
            <Segmented label={t('Law', 'விதி')} value={law} onChange={setLaw} options={[{ value: '1', label: t('1 · Ellipses', '1 · வடிவம்') }, { value: '2', label: t('2 · Areas', '2 · பரப்பு') }, { value: '3', label: t('3 · Periods', '3 · காலம்') }]} />
            {law !== '3' && (
              <>
                <Slider label={t('Eccentricity (how stretched)', 'மையத்தொலைத்தகவு (நீள்வு)')} value={e} min={0} max={0.9} step={0.01} onChange={setE} display={e.toFixed(2)} accent="var(--color-earth)" />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dim">{e < 0.05 ? t('A circle', 'வட்டம்') : e < 0.3 ? t('Slightly stretched', 'சற்று நீண்டது') : e < 0.7 ? t('Clearly elliptical', 'தெளிவான நீள்வட்டம்') : t('Very stretched, like a comet', 'வால்மீன் போல மிக நீண்டது')}</span>
                  <PlayButton playing={playing} onToggle={() => setPlaying((x) => !x)} />
                </div>
              </>
            )}
          </Panel>
          {law !== '3' && (
            <Panel className="grid grid-cols-2 gap-4">
              <Stat label={t('Distance from Sun', 'சூரியனிலிருந்து தொலைவு')} value={`${r.toFixed(2)} a`} hint={t('a = average distance', 'a = சராசரித் தொலைவு')} />
              <Stat label={t('Speed', 'வேகம்')} value={`${speed.toFixed(2)}×`} hint={t('vs. a circular orbit', 'வட்டப்பாதையுடன் ஒப்பிட்டால்')} />
            </Panel>
          )}
          <Panel>
            <p className="text-dim">
              {t("Real orbits: Earth e = 0.017 (almost a circle), Mars 0.09, Mercury 0.21, Halley's Comet 0.97.", 'உண்மைப் பாதைகள்: பூமி e = 0.017 (ஏறக்குறைய வட்டம்), செவ்வாய் 0.09, புதன் 0.21, ஹாலி வால்மீன் 0.97.')}
            </p>
          </Panel>
          <Advanced title={t('Newton explains Kepler', 'கெப்ளர் விதிகளுக்கு நியூட்டனின் விளக்கம்')}>
            <p>{t('Newton showed all three laws follow from gravity, F = GMm/r². Law 2 is conservation of angular momentum.', 'மூன்று விதிகளும் ஈர்ப்பு விசையிலிருந்து (F = GMm/r²) வருகின்றன என்று நியூட்டன் காட்டினார். விதி 2 என்பது கோண உந்த அழிவின்மை.')}</p>
            <p className="mt-2">{t('Full Law 3: T² = 4π²a³ / G(M + m). Speed at distance r (vis-viva): v² = GM(2/r − 1/a).', 'முழு விதி 3: T² = 4π²a³ / G(M + m). r தொலைவில் வேகம்: v² = GM(2/r − 1/a).')}</p>
          </Advanced>
        </>
      }
    />
  )
}
