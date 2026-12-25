import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import type { Bi } from '../tamil/lib'
import { useId, useState } from 'react'
import { Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { SPECTRAL_CLASSES, SUN_TEMP, kelvinToCss, planck, spectralClass, wienPeakNm } from './physics'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const T_MIN = 2400
const T_MAX = 40000
const toSlider = (k: number) => (Math.log(k / T_MIN) / Math.log(T_MAX / T_MIN)) * 1000
const fromSlider = (v: number) => T_MIN * Math.pow(T_MAX / T_MIN, v / 1000)

const PRESETS: { name: Bi; k: number; giant?: boolean }[] = [
  { name: bi('Proxima Centauri', 'பிராக்சிமா'), k: 3042 },
  { name: bi('Betelgeuse', 'திருவாதிரை'), k: 3600, giant: true },
  { name: bi('Arcturus', 'சுவாதி'), k: 4290, giant: true },
  { name: bi('Sun', 'சூரியன்'), k: SUN_TEMP },
  { name: bi('Procyon', 'புரோசியான்'), k: 6530 },
  { name: bi('Sirius', 'சிரியஸ்'), k: 9940 },
  { name: bi('Rigel', 'ரிகல்'), k: 12100 },
  { name: bi('Naos', 'நாவோஸ்'), k: 40000 },
]

// Spectrum plot geometry
const PW = 520
const PH = 200
const NM_MIN = 100
const NM_MAX = 2000
const nmToX = (nm: number) => ((nm - NM_MIN) / (NM_MAX - NM_MIN)) * PW

function curvePath(k: number) {
  const peak = planck(Math.min(Math.max(wienPeakNm(k), NM_MIN), NM_MAX), k)
  let d = ''
  for (let nm = NM_MIN; nm <= NM_MAX; nm += 10) {
    const y = PH - (planck(nm, k) / peak) * (PH - 10)
    d += `${d ? 'L' : 'M'} ${nmToX(nm).toFixed(1)} ${y.toFixed(1)} `
  }
  return d
}

function Spectrum({ k }: { k: number }) {
  const { t } = useLang()
  const gid = useId()
  return (
    <svg viewBox={`-40 -14 ${PW + 92} ${PH + 76}`} className="w-full" role="img" aria-label={t(`Light given out at each wavelength for ${Math.round(k)} K; peak at ${Math.round(wienPeakNm(k))} nm`, `${Math.round(k)} K-இல் ஒவ்வோர் அலைநீளத்திலும் வெளிவரும் ஒளி; உச்சம் ${Math.round(wienPeakNm(k))} nm`)}>
      <defs>
        <linearGradient id={gid} x1="0" x2="1">
          {['#7a00ff', '#0040ff', '#00c8ff', '#00ff40', '#ffff00', '#ff8000', '#ff0000'].map((c, i) => (
            <stop key={c} offset={`${(i / 6) * 100}%`} stopColor={c} />
          ))}
        </linearGradient>
      </defs>
      <rect x={nmToX(380)} y={0} width={nmToX(750) - nmToX(380)} height={PH} fill={`url(#${gid})`} opacity={0.22} />
      <text x={nmToX(380) + 8} y={20} fill="var(--color-star)" fontSize={22}>{t('visible', 'காணும் ஒளி')}</text>
      <text x={nmToX(380) - 8} y={20} fill="var(--color-dim)" fontSize={22} textAnchor="end">{t('ultraviolet', 'புற ஊதா')}</text>
      <text x={nmToX(1400)} y={20} fill="var(--color-dim)" fontSize={22} textAnchor="middle">{t('infrared', 'அகச்சிவப்பு')}</text>
      <line x1={0} y1={PH} x2={PW} y2={PH} stroke="var(--color-space-600)" />
      {[500, 1000, 1500, 2000].map((nm) => (
        <text key={nm} x={nmToX(nm)} y={PH + 28} fill="var(--color-dim)" fontSize={21} textAnchor="middle">{nm} nm</text>
      ))}
      <path d={curvePath(SUN_TEMP)} fill="none" stroke="var(--color-dim)" strokeDasharray="4 5" strokeWidth={1.5} />
      <path d={curvePath(k)} fill="none" stroke={kelvinToCss(k)} strokeWidth={3} />
      {wienPeakNm(k) <= NM_MAX && wienPeakNm(k) >= NM_MIN && (
        <line x1={nmToX(wienPeakNm(k))} y1={10} x2={nmToX(wienPeakNm(k))} y2={PH} stroke={kelvinToCss(k)} strokeDasharray="2 4" />
      )}
      <text x={PW} y={PH + 58} fill="var(--color-dim)" fontSize={21} textAnchor="end">{t('dashed: the Sun (shape only)', 'புள்ளிக்கோடு: சூரியன் (வடிவம் மட்டும்)')}</text>
    </svg>
  )
}

const STAR_VIEW = [-100, -100, 200, 200] as const

export function StarColourSlide() {
  const { lang, t } = useLang()
  const [k, setK] = useState(SUN_TEMP)
  const [giant, setGiant] = useState(false)
  // Above about 7000 K the surface no longer bubbles
  const type = giant ? 'giant' : k < 3900 ? 'dwarf' : k < 7000 ? 'sunlike' : 'hot'
  const cls = spectralClass(k)
  const color = kelvinToCss(k)

  return (
    <DemoSlide
      fact="star-colour"
      kicker="Stars · 1"
      title={t("A star's colour is its thermometer", 'நிறமே விண்மீனின் வெப்பமானி')}
      lead={t('Hot things glow. Cooler stars glow red, medium ones yellow-white, and the hottest blue-white, just like metal heated in a forge.', 'வெப்பமான பொருட்கள் ஒளிரும். வெப்பம் குறைந்த விண்மீன்கள் சிவப்பாகவும், நடுத்தரமானவை மஞ்சள்-வெள்ளையாகவும், மிக வெப்பமானவை நீல-வெள்ளையாகவும் ஒளிரும்; உலையில் காய்ச்சிய உலோகம் போல.')}
      visual={
        <div className="grid items-center gap-4 rounded-2xl border border-space-700 bg-space-950/60 p-4 md:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)]">
          <div className="flex aspect-square items-center justify-center">
            <div
              className="aspect-square w-4/5 rounded-full transition-[box-shadow] duration-200"
              style={{ boxShadow: `0 0 60px 12px ${color}, 0 0 140px 36px ${color.replace('rgb', 'rgba').replace(')', ',0.35)')}` }}
            >
              <Stage3D viewBox={STAR_VIEW} label={t(`A ${cls.color[0].toLowerCase()} star at ${Math.round(k)} K`, `${cls.color[1]} விண்மீன், ${Math.round(k)} K`)} items={[{ k: 'star', type, x: 0, y: 0, r: giant || type === 'hot' ? 110 : 104, color, detail: 3 }]} className="w-full rounded-full">
                {(flat) => flat && <circle r={100} fill={color} />}
              </Stage3D>
            </div>
          </div>
          <Spectrum k={k} />
        </div>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <Slider label={t('Surface temperature', 'மேற்பரப்பு வெப்பநிலை')} value={toSlider(k)} min={0} max={1000} onChange={(v) => { setK(fromSlider(v)); setGiant(false) }} display={`${Math.round(k).toLocaleString()} K`} accent={color} />
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button key={p.name[0]} type="button" onClick={() => { setK(p.k); setGiant(Boolean(p.giant)) }} className="rounded-full border border-space-600 px-2.5 py-1 text-xs text-dim hover:text-star">
                  <span className="mr-1.5 inline-block h-2 w-2 rounded-full" style={{ background: kelvinToCss(p.k) }} />
                  {t(...p.name)}
                </button>
              ))}
            </div>
          </Panel>
          <Callout color={color}>
            {t(`Class ${cls.cls} · ${cls.color[0]} star`, `${cls.cls} வகை · ${cls.color[1]} விண்மீன்`)}
          </Callout>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label={t('Temperature', 'வெப்பநிலை')} value={`${Math.round(k).toLocaleString()} K`} hint={`≈ ${Math.round(k - 273).toLocaleString()} °C`} />
            <Stat label={t('Like', 'எடுத்துக்காட்டு')} value={t(...cls.example)} />
          </Panel>
          <BasicOnly>
            <p className="text-dim">
              {lang === 'ta' ? <>விண்மீன் வகைகள், மிக வெப்பமானதிலிருந்து: <strong className="text-star">O B A F G K M</strong>. O மிக வெப்பம்; M மிகக் குறைவு. சூரியன் G வகை.</> : <>Star types in order, hottest first: <strong className="text-star">O B A F G K M</strong>. Remember: “Oh Be A Fine Guy/Girl, Kiss Me”.</>}
            </p>
          </BasicOnly>
          <Advanced title={t("Wien's law", 'வீனின் விதி')}>
            <p>{lang === 'ta' ? <>உச்ச அலைநீளம் λ<sub>max</sub> = b / T; இங்கே b = 2.898 × 10⁻³ m·K.</> : <>Peak wavelength λ<sub>max</sub> = b / T, with b = 2.898 × 10⁻³ m·K.</>}</p>
            <p className="mt-2 font-mono text-star">
              λmax = 2.898 × 10⁶ / {Math.round(k)} ≈ {Math.round(wienPeakNm(k))} nm
            </p>
            <p className="mt-2">
              {t('Why no green stars? A star peaking in green still gives out plenty of red and blue, and the mix looks white.', 'பச்சை விண்மீன்கள் ஏன் இல்லை? பச்சையில் உச்சம் பெறும் விண்மீனும் சிவப்பையும் நீலத்தையும் நிறைய வெளியிடுகிறது; அந்தக் கலவை வெள்ளையாகத் தெரியும்.')}
            </p>
            <div className="mt-3 flex gap-1">
              {SPECTRAL_CLASSES.map((s) => (
                <span key={s.cls} className="flex-1 rounded py-1 text-center text-xs font-bold text-space-950" style={{ background: kelvinToCss(Math.max(s.min, 3000) + 500) }}>
                  {s.cls}
                </span>
              ))}
            </div>
          </Advanced>
        </>
      }
    />
  )
}
