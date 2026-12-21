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

const PRESETS: { name: string; k: number; giant?: boolean }[] = [
  { name: 'Proxima Centauri', k: 3042 },
  { name: 'Betelgeuse', k: 3600, giant: true },
  { name: 'Arcturus', k: 4290, giant: true },
  { name: 'Sun', k: SUN_TEMP },
  { name: 'Procyon', k: 6530 },
  { name: 'Sirius', k: 9940 },
  { name: 'Rigel', k: 12100 },
  { name: 'Naos', k: 40000 },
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
  const gid = useId()
  return (
    <svg viewBox={`-40 -14 ${PW + 92} ${PH + 76}`} className="w-full" role="img" aria-label={`Light given out at each wavelength for ${Math.round(k)} K; peak at ${Math.round(wienPeakNm(k))} nm`}>
      <defs>
        <linearGradient id={gid} x1="0" x2="1">
          {['#7a00ff', '#0040ff', '#00c8ff', '#00ff40', '#ffff00', '#ff8000', '#ff0000'].map((c, i) => (
            <stop key={c} offset={`${(i / 6) * 100}%`} stopColor={c} />
          ))}
        </linearGradient>
      </defs>
      <rect x={nmToX(380)} y={0} width={nmToX(750) - nmToX(380)} height={PH} fill={`url(#${gid})`} opacity={0.22} />
      <text x={(nmToX(380) + nmToX(750)) / 2} y={20} fill="var(--color-star)" fontSize={22} textAnchor="middle">visible</text>
      <text x={nmToX(200)} y={20} fill="var(--color-dim)" fontSize={22} textAnchor="middle">ultraviolet</text>
      <text x={nmToX(1400)} y={20} fill="var(--color-dim)" fontSize={22} textAnchor="middle">infrared</text>
      <line x1={0} y1={PH} x2={PW} y2={PH} stroke="var(--color-space-600)" />
      {[500, 1000, 1500, 2000].map((nm) => (
        <text key={nm} x={nmToX(nm)} y={PH + 28} fill="var(--color-dim)" fontSize={21} textAnchor="middle">{nm} nm</text>
      ))}
      <path d={curvePath(SUN_TEMP)} fill="none" stroke="var(--color-dim)" strokeDasharray="4 5" strokeWidth={1.5} />
      <path d={curvePath(k)} fill="none" stroke={kelvinToCss(k)} strokeWidth={3} />
      {wienPeakNm(k) <= NM_MAX && wienPeakNm(k) >= NM_MIN && (
        <line x1={nmToX(wienPeakNm(k))} y1={10} x2={nmToX(wienPeakNm(k))} y2={PH} stroke={kelvinToCss(k)} strokeDasharray="2 4" />
      )}
      <text x={PW} y={PH + 58} fill="var(--color-dim)" fontSize={21} textAnchor="end">dashed: the Sun (shape only)</text>
    </svg>
  )
}

const STAR_VIEW = [-100, -100, 200, 200] as const

export function StarColourSlide() {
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
      title="A star's colour is its thermometer"
      lead="Hot things glow. Cooler stars glow red, medium ones yellow-white, and the hottest blue-white, just like metal heated in a forge."
      visual={
        <div className="grid items-center gap-4 rounded-2xl border border-space-700 bg-space-950/60 p-4 md:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)]">
          <div className="flex aspect-square items-center justify-center">
            <div
              className="aspect-square w-4/5 rounded-full transition-[box-shadow] duration-200"
              style={{ boxShadow: `0 0 60px 12px ${color}, 0 0 140px 36px ${color.replace('rgb', 'rgba').replace(')', ',0.35)')}` }}
            >
              <Stage3D viewBox={STAR_VIEW} label={`A ${cls.color.toLowerCase()} star at ${Math.round(k)} K`} items={[{ k: 'star', type, x: 0, y: 0, r: giant || type === 'hot' ? 110 : 104, color, detail: 3 }]} className="w-full rounded-full">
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
            <Slider label="Surface temperature" value={toSlider(k)} min={0} max={1000} onChange={(v) => { setK(fromSlider(v)); setGiant(false) }} display={`${Math.round(k).toLocaleString()} K`} accent={color} />
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button key={p.name} type="button" onClick={() => { setK(p.k); setGiant(Boolean(p.giant)) }} className="rounded-full border border-space-600 px-2.5 py-1 text-xs text-dim hover:text-star">
                  <span className="mr-1.5 inline-block h-2 w-2 rounded-full" style={{ background: kelvinToCss(p.k) }} />
                  {p.name}
                </button>
              ))}
            </div>
          </Panel>
          <Callout color={color}>
            Class {cls.cls} · {cls.color} star
          </Callout>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label="Temperature" value={`${Math.round(k).toLocaleString()} K`} hint={`≈ ${Math.round(k - 273).toLocaleString()} °C`} />
            <Stat label="Like" value={cls.example} />
          </Panel>
          <BasicOnly>
            <p className="text-dim">
              Star types in order, hottest first: <strong className="text-star">O B A F G K M</strong>. Remember: “Oh Be A Fine Guy/Girl, Kiss Me”.
            </p>
          </BasicOnly>
          <Advanced title="Wien's law">
            <p>Peak wavelength λ<sub>max</sub> = b / T, with b = 2.898 × 10⁻³ m·K.</p>
            <p className="mt-2 font-mono text-star">
              λmax = 2.898 × 10⁶ / {Math.round(k)} ≈ {Math.round(wienPeakNm(k))} nm
            </p>
            <p className="mt-2">
              Why no green stars? A star peaking in green still gives out plenty of red and blue, and the mix looks white.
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
