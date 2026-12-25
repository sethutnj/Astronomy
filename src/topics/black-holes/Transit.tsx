import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import { useRef, useState } from 'react'
import { PlayButton, Segmented, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const STARS = {
  sun: { label: bi('Sun-like star', 'சூரியன் போன்றது'), radiusRe: 109, color: '#ffe2a8', type: 'sunlike' },
  dwarf: { label: bi('Red dwarf', 'செங்குறுமீன்'), radiusRe: 13, color: '#ff8a5c', type: 'dwarf' },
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
  const { lang, t } = useLang()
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
  const plotY = (b: number) => 28 + ((1 - b) / yRange) * 150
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
      title={t('Finding planets around other stars', 'புறக்கோள்களைக் கண்டறிதல்')}
      lead={<>{lang === 'ta' ? <><Term id="exoplanet">புறக்கோள்களை</Term> நேரடியாகக் காண்பது அரிது: அவற்றின் விண்மீன்கள் பல நூறு கோடி மடங்கு பிரகாசமானவை. ஆனால் கோள் தன் விண்மீனின் முன் கடக்கும்போது ஒளி சற்றே மங்கும். இந்தக் “கடப்பு முறை” ஆயிரக்கணக்கான கோள்களைக் கண்டறிந்துள்ளது.</> : <>We can't usually see <Term id="exoplanet">exoplanets</Term> directly: their stars are billions of times brighter. But when a planet passes in front of its star, the starlight dims a tiny bit. This “transit method” has found thousands of worlds.</>}</>}
      visual={
        <div className="space-y-3 rounded-2xl border border-space-700 bg-space-950/60 p-3 lg:grid lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-5 lg:space-y-0">
          <Stage3D viewBox={VIEW} maxVh={34} className="w-full" label={t('A planet passing in front of its star', 'தன் விண்மீனின் முன் கடக்கும் கோள்')} items={items} under={<circle r={STAR_PX + 25} fill={s.color} opacity={0.12} />}>
            {(flat) => flat && (<>
              <circle r={STAR_PX} fill={s.color} />
              <circle cx={px} cy={py} r={planetPx} fill="#0b0d1f" stroke="#334" />
            </>)}
          </Stage3D>
          <svg viewBox="0 0 600 200" className="w-full" role="img" aria-label={t(`Light curve: brightness dips by ${(depth * 100).toFixed(3)}%`, `ஒளி வளைகோடு: பிரகாசம் ${(depth * 100).toFixed(3)}% குறைகிறது`)}>
            <text x={0} y={16} fill="var(--color-dim)" fontSize={17}>{t('Brightness we measure →  time', 'நாம் அளக்கும் பிரகாசம் →  நேரம்')}</text>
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
            <Segmented label={t('Star', 'விண்மீன்')} value={star} onChange={(v) => { setStar(v); setCurve([]) }} options={[{ value: 'sun', label: t(...STARS.sun.label) }, { value: 'dwarf', label: t(...STARS.dwarf.label) }]} />
            <Slider label={t('Planet size', 'கோளின் அளவு')} value={planetRe} min={0.5} max={15} step={0.1} onChange={(v) => { setPlanetRe(v); setCurve([]) }} display={t(`${planetRe.toFixed(1)} × Earth`, `${planetRe.toFixed(1)} × பூமி`)} accent="#f472b6" />
            <div className="flex flex-wrap gap-1.5">
              {([[bi('Earth', 'பூமி'), 1], [bi('Neptune', 'நெப்டியூன்'), 3.9], [bi('Jupiter', 'வியாழன்'), 11.2]] as const).map(([n, v]) => (
                <button key={n[0]} type="button" onClick={() => { setPlanetRe(v); setCurve([]) }} className="rounded-full border border-space-600 px-2.5 py-1 text-xs text-dim hover:text-star">{t(`${n[0]}-sized`, `${n[1]} அளவு`)}</button>
              ))}
            </div>
            <div className="flex items-end justify-between gap-3">
              <Segmented label={t('Real-world noise', 'உண்மை இரைச்சல்')} value={noise} onChange={(v) => { setNoise(v); setCurve([]) }} options={[{ value: 'off', label: t('Off', 'மறை') }, { value: 'on', label: t('On', 'காட்டு') }]} />
              <PlayButton playing={playing} onToggle={() => setPlaying((p) => !p)} />
            </div>
          </Panel>
          <Callout color={detectable ? 'var(--color-aurora)' : '#fb923c'}>
            {detectable ? t(`Dip of ${(depth * 100).toPrecision(2)}%: planet detected!`, `${(depth * 100).toPrecision(2)}% மங்கல்: கோள் கண்டறியப்பட்டது!`) : t('The dip is lost in the noise: too small to see', 'மங்கல் இரைச்சலில் மறைந்துவிட்டது: காண முடியாத அளவு சிறியது')}
          </Callout>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label={t('Light blocked', 'மறைந்த ஒளி')} value={`${(depth * 1e6).toLocaleString(undefined, { maximumFractionDigits: 0 })} ppm`} hint={t('parts per million', 'பத்து லட்சத்தில் பங்கு')} />
            <Stat label={t('Planet ÷ star width', 'கோள் ÷ விண்மீன் அகலம்')} value={`1 / ${Math.round(1 / ratio)}`} />
          </Panel>
          <BasicOnly>
            <p className="text-dim">{t("Small stars make small planets much easier to spot. Over 6,000 exoplanets are now confirmed, many found by NASA's Kepler and TESS telescopes.", 'சிறிய விண்மீன்களில் சிறிய கோள்களைக் கண்டறிவது எளிது. இதுவரை 6,000-க்கும் மேற்பட்ட புறக்கோள்கள் உறுதிசெய்யப்பட்டுள்ளன; பலவற்றை நாசாவின் கெப்ளர், TESS தொலைநோக்கிகள் கண்டறிந்தன.')}</p>
          </BasicOnly>
          <Advanced title={t('Reading the light curve', 'ஒளி வளைகோட்டைப் படித்தல்')}>
            <p>{lang === 'ta' ? <>ஆழம் = (R<sub>p</sub> / R<sub>★</sub>)²; எனவே R<sub>p</sub> = R<sub>★</sub>√ஆழம். இரு மங்கல்களுக்கு இடையிலான காலமே சுற்றுக்காலம்; கெப்ளரின் மூன்றாம் விதி சுற்றுப்பாதையின் அளவைத் தரும்.</> : <>Depth = (R<sub>p</sub> / R<sub>★</sub>)², so R<sub>p</sub> = R<sub>★</sub>√depth. The time between dips gives the orbital period, and Kepler's third law then gives the orbit size.</>}</p>
            <p className="mt-2">{t("During a transit, starlight also filters through the planet's atmosphere, so JWST can read its spectrum: water, CO₂ and more.", 'கடப்பின்போது விண்மீன் ஒளி கோளின் வளிமண்டலம் வழியாகவும் வருகிறது; ஜேம்ஸ் வெப் அதன் நிறமாலையைப் படித்து நீர், CO₂ போன்றவற்றை அறியும்.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
