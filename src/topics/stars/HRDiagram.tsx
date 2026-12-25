import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import { Term } from '../../components/Term'
import { useState } from 'react'
import { Segmented } from '../../components/Controls'
import { DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { useLevel } from '../../hooks/useLevel'
import { SUN_TEMP, kelvinToCss, seeded, spectralClass } from './physics'
import { NAMED_STARS, type NamedStar } from './starData'

const W = 720
const H = 520
const M = { l: 84, r: 20, t: 20, b: 64 }
const LOGT_MAX = Math.log10(40000)
const LOGT_MIN = Math.log10(2500)
const LOGL_MAX = 6
const LOGL_MIN = -4.5

const x = (temp: number) => M.l + ((LOGT_MAX - Math.log10(temp)) / (LOGT_MAX - LOGT_MIN)) * (W - M.l - M.r)
const y = (lum: number) => M.t + ((LOGL_MAX - Math.log10(lum)) / (LOGL_MAX - LOGL_MIN)) * (H - M.t - M.b)

type Dot = { temp: number; lum: number }

function backgroundStars(): Dot[] {
  const rnd = seeded(42)
  const dots: Dot[] = []
  const between = (a: number, b: number) => a + (b - a) * rnd()
  const msLogL = (logT: number) => (logT < 3.7613 ? 9 : 6.5) * (logT - 3.7613)
  for (let i = 0; i < 260; i++) {
    const logT = between(3.45, 4.55)
    dots.push({ temp: 10 ** logT, lum: 10 ** (msLogL(logT) + between(-0.35, 0.35)) })
  }
  for (let i = 0; i < 45; i++) dots.push({ temp: 10 ** between(3.55, 3.72), lum: 10 ** between(1.2, 3) })
  for (let i = 0; i < 25; i++) dots.push({ temp: 10 ** between(3.5, 4.45), lum: 10 ** between(4.3, 5.7) })
  for (let i = 0; i < 30; i++) {
    const logT = between(3.85, 4.45)
    dots.push({ temp: 10 ** logT, lum: 10 ** (-3.84 + 4 * (logT - 3.7613) + between(-0.3, 0.3)) })
  }
  return dots
}

const DOTS = backgroundStars()

/** Luminosity of a star of radius r (in Suns) at temperature t: L = R² (T/T☉)⁴ */
const lumFor = (r: number, t: number) => r * r * (t / SUN_TEMP) ** 4

const REGIONS = [
  { label: bi('Main sequence', 'முதன்மை வரிசை'), x: x(9000), y: y(0.3), rotate: 32, color: 'var(--color-star)' },
  { label: bi('Giants', 'பெருமீன்கள்'), x: x(4300), y: y(900), rotate: 0, color: '#fdba74' },
  { label: bi('Supergiants', 'மீப்பெருமீன்கள்'), x: x(9000), y: y(600000), rotate: 0, color: '#fca5a5' },
  { label: bi('White dwarfs', 'வெண்குறுமீன்கள்'), x: x(14000), y: y(0.0005), rotate: 18, color: '#bfdbfe' },
]

export function HRDiagramSlide() {
  const { lang, t } = useLang()
  const { level } = useLevel()
  const [selected, setSelected] = useState<NamedStar>(NAMED_STARS[0])
  const [labels, setLabels] = useState<'some' | 'all'>('some')

  return (
    <DemoSlide
      notesBeside
      kicker="Stars · 3"
      title={t('The HR diagram: a map of stars', 'HR வரைபடம்: விண்மீன்களின் வரைபடம்')}
      lead={<>{lang === 'ta' ? <>விண்மீன்களை வெப்பநிலை (வெப்பமானவை இடப்பக்கம்!), ஒளிர்வு ஆகியவற்றின்படி குறித்தால் அவை குழுக்களாகப் பிரியும். சூரியன் உட்படப் பெரும்பாலானவை <Term id="main-sequence">முதன்மை வரிசையில்</Term> உள்ளன. பெயருள்ள விண்மீனைக் கிளிக் செய்யுங்கள்.</> : <>Plot stars by temperature (hot on the left!) and brightness, and they fall into groups. Most, like the Sun, sit on a band called the <Term id="main-sequence">main sequence</Term>. Click any named star.</>}</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-space-950/60 p-2">
          <svg viewBox={`0 0 ${W} ${H}`} className="max-h-[64vh] w-full" role="img" aria-label={t('Hertzsprung–Russell diagram of temperature against luminosity', 'வெப்பநிலை, ஒளிர்வு அடிப்படையிலான ஹெர்ட்ஸ்பிரங்–ரசல் வரைபடம்')}>
            {/* Axes */}
            <line x1={M.l} y1={H - M.b} x2={W - M.r} y2={H - M.b} stroke="var(--color-space-600)" />
            <line x1={M.l} y1={M.t} x2={M.l} y2={H - M.b} stroke="var(--color-space-600)" />
            {[30000, 10000, 6000, 3000].map((k) => (
              <g key={k}>
                <line x1={x(k)} y1={H - M.b} x2={x(k)} y2={H - M.b + 6} stroke="var(--color-space-600)" />
                <text x={x(k)} y={H - M.b + 26} fill="var(--color-dim)" fontSize={18} textAnchor="middle">{k.toLocaleString()} K</text>
              </g>
            ))}
            <text x={(M.l + W - M.r) / 2} y={H - 8} fill="var(--color-dim)" fontSize={18} textAnchor="middle">{t('← hotter · Surface temperature · cooler →', '← அதிக வெப்பம் · மேற்பரப்பு வெப்பநிலை · குறைவு →')}</text>
            {[-4, -2, 0, 2, 4, 6].map((p) => (
              <g key={p}>
                <line x1={M.l - 6} y1={y(10 ** p)} x2={M.l} y2={y(10 ** p)} stroke="var(--color-space-600)" />
                <text x={M.l - 10} y={y(10 ** p) + 6} fill="var(--color-dim)" fontSize={18} textAnchor="end">
                  {p === 0 ? '1' : `10${p < 0 ? '⁻' : ''}${'⁰¹²³⁴⁵⁶'[Math.abs(p)]}`}
                </text>
              </g>
            ))}
            <text transform={`translate(20 ${(M.t + H - M.b) / 2}) rotate(-90)`} fill="var(--color-dim)" fontSize={18} textAnchor="middle">
              {t('Luminosity (Sun = 1) →', 'ஒளிர்வு (சூரியன் = 1) →')}
            </text>

            {/* Lines of equal size (advanced) */}
            {level === 'advanced' &&
              [0.01, 1, 100, 1000].map((r) => (
                <g key={r}>
                  <line x1={x(40000)} y1={y(lumFor(r, 40000))} x2={x(2500)} y2={y(lumFor(r, 2500))} stroke="var(--color-nebula)" strokeOpacity={0.45} strokeDasharray="5 6" />
                  <text x={x(2900)} y={y(lumFor(r, 2900)) - 6} fill="var(--color-nebula)" fontSize={18} textAnchor="end">{r} R☉</text>
                </g>
              ))}

            <defs>
              <clipPath id="hr-plot">
                <rect x={M.l} y={M.t} width={W - M.l - M.r} height={H - M.t - M.b} />
              </clipPath>
            </defs>
            <g clipPath="url(#hr-plot)">
              {DOTS.map((d, i) => (
                <circle key={i} cx={x(d.temp)} cy={y(d.lum)} r={2.2} fill={kelvinToCss(d.temp)} opacity={0.45} />
              ))}
            </g>

            {REGIONS.map((r) => (
              <text key={r.label[0]} x={r.x} y={r.y} transform={`rotate(${r.rotate} ${r.x} ${r.y})`} fill={r.color} fontSize={21} fontWeight={700} textAnchor="middle" opacity={0.85}>
                {t(...r.label)}
              </text>
            ))}

            {NAMED_STARS.map((s) => {
              const active = s.name === selected.name
              const showLabel = active || labels === 'all' || ['Sun', 'Betelgeuse', 'Rigel', 'Sirius B', 'Proxima Centauri', 'Sirius A'].includes(s.name[0])
              return (
                <g key={s.name[0]} className="cursor-pointer" onClick={() => setSelected(s)}>
                  <circle cx={x(s.temp)} cy={y(s.lum)} r={14} fill="transparent" />
                  <circle cx={x(s.temp)} cy={y(s.lum)} r={active ? 9 : 6} fill={kelvinToCss(s.temp)} stroke={active ? '#fff' : 'rgba(0,0,0,0.5)'} strokeWidth={active ? 3 : 1} />
                  {showLabel && (
                    // Stars near the cool (right) edge are labelled on their left so the name stays on the chart.
                    <text
                      x={x(s.temp) > W - 190 ? x(s.temp) - 13 : x(s.temp) + 13}
                      y={y(s.lum) + 6}
                      textAnchor={x(s.temp) > W - 190 ? 'end' : 'start'}
                      fill={active ? '#fff' : 'var(--color-star)'}
                      fontSize={active ? 20 : 18}
                      fontWeight={active ? 700 : 400}
                    >
                      {t(...s.name)}
                    </text>
                  )}
                  <title>{t(...s.name)}</title>
                </g>
              )
            })}
          </svg>
        </div>
      }
      panel={
        <>
          <Panel>
            <div className="flex items-center gap-3">
              <span className="h-8 w-8 shrink-0 rounded-full" style={{ background: kelvinToCss(selected.temp), boxShadow: `0 0 16px ${kelvinToCss(selected.temp)}` }} />
              <div>
                <h2 className="text-2xl font-bold">{t(...selected.name)}</h2>
                <div className="text-sm text-dim">{t(...selected.group)} · {t(`class ${spectralClass(selected.temp).cls}`, `${spectralClass(selected.temp).cls} வகை`)}</div>
              </div>
            </div>
            <p className="mt-3 text-dim">{t(...selected.note)}</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <Stat label={t('Temperature', 'வெப்பநிலை')} value={`${selected.temp.toLocaleString()} K`} />
              <Stat label={t('Brightness', 'ஒளிர்வு')} value={selected.lum >= 1 ? t(`${selected.lum.toLocaleString()} × Sun`, `சூரியனைப் போல் ${selected.lum.toLocaleString()} மடங்கு`) : t(`1/${Math.round(1 / selected.lum).toLocaleString()} of Sun`, `சூரியனில் 1/${Math.round(1 / selected.lum).toLocaleString()}`)} />
            </div>
          </Panel>
          <Panel>
            <Segmented label={t('Star names', 'விண்மீன் பெயர்கள்')} value={labels} onChange={setLabels} options={[{ value: 'some', label: t('A few', 'சில') }, { value: 'all', label: t('All', 'அனைத்தும்') }]} />
          </Panel>
          <BasicOnly>
            <p className="text-dim">
              {lang === 'ta' ? <>மேல் வலப்பக்கம்: வெப்பம் குறைவு, ஆனால் மிகப் பிரகாசம்; எனவே அவை <em>மிகப் பெரியவை</em> (பெருமீன்கள்). கீழ் இடப்பக்கம்: வெப்பம் அதிகம், ஆனால் மங்கல்; எனவே <em>மிகச் சிறியவை</em> (வெண்குறுமீன்கள்).</> : <>Top right: cool but very bright, so they must be <em>huge</em> (giants). Bottom left: hot but dim, so they must be <em>tiny</em> (white dwarfs).</>}
            </p>
          </BasicOnly>
          <Advanced title={t('Reading size from the diagram', 'வரைபடத்திலிருந்து அளவை அறிதல்')}>
            <p>{t('Luminosity L = 4πR²σT⁴, so in solar units L = R² (T / 5772 K)⁴.', 'ஒளிர்வு L = 4πR²σT⁴; சூரிய அலகுகளில் L = R² (T / 5772 K)⁴.')}</p>
            <p className="mt-2">
              {t(`The dashed purple lines join stars of equal radius. ${selected.name[0]} works out at about`, `ஊதாப் புள்ளிக்கோடுகள் சம ஆரமுள்ள விண்மீன்களை இணைக்கின்றன. ${selected.name[1]}: ஆரம் சுமார்`)}{' '}
              <strong className="text-star">{Math.sqrt(selected.lum / (selected.temp / SUN_TEMP) ** 4).toPrecision(2)} R☉</strong>.
            </p>
          </Advanced>
        </>
      }
    />
  )
}
