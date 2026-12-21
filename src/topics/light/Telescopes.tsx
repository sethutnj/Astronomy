import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { Segmented, Slider } from '../../components/Controls'
import { DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'

type Kind = 'refractor' | 'reflector'

const PRESETS = [
  { name: 'Your eye', d: 0.007 },
  { name: 'Binoculars', d: 0.05 },
  { name: 'School telescope', d: 0.114 },
  { name: 'Hubble', d: 2.4 },
  { name: 'James Webb', d: 6.5 },
  { name: 'Keck', d: 10 },
  { name: 'Extremely Large Telescope', d: 39 },
]

const toSlider = (d: number) => (Math.log(d / 0.007) / Math.log(40 / 0.007)) * 1000
const fromSlider = (v: number) => 0.007 * Math.pow(40 / 0.007, v / 1000)
const fmtD = (d: number) => (d < 1 ? `${(d * 100).toFixed(d < 0.1 ? 1 : 0)} cm` : `${d.toFixed(1)} m`)

function Ray({ d, delay }: { d: string; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="#fde68a"
      strokeWidth={2}
      initial={{ pathLength: reduce ? 1 : 0, opacity: 0.9 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.6, delay, repeat: reduce ? 0 : Infinity, repeatDelay: 1 }}
    />
  )
}

function Refractor() {
  const ys = [90, 120, 150, 180, 210]
  const fx = 470
  return (
    <g>
      <rect x={110} y={70} width={400} height={160} rx={10} fill="rgba(40,48,90,0.5)" stroke="var(--color-space-600)" />
      <ellipse cx={120} cy={150} rx={14} ry={78} fill="rgba(140,200,255,0.35)" stroke="#8cc8ff" strokeWidth={2} />
      <rect x={510} y={135} width={50} height={30} rx={4} fill="rgba(140,200,255,0.25)" stroke="#8cc8ff" />
      {ys.map((y, i) => (
        <Ray key={y} d={`M 0 ${y} L 120 ${y} L ${fx} 150 L 560 ${150 + (150 - y) * 0.25}`} delay={i * 0.08} />
      ))}
      <circle cx={fx} cy={150} r={4} fill="#fff" />
      <text x={120} y={258} fill="#8cc8ff" fontSize={17} textAnchor="middle">Objective lens</text>
      <text x={fx} y={60} fill="var(--color-dim)" fontSize={17} textAnchor="middle">focus</text>
      <text x={555} y={190} fill="#8cc8ff" fontSize={17} textAnchor="middle">Eyepiece</text>
    </g>
  )
}

function Reflector() {
  const ys = [95, 120, 145, 170, 195]
  return (
    <g>
      <rect x={60} y={70} width={470} height={160} rx={10} fill="rgba(40,48,90,0.5)" stroke="var(--color-space-600)" />
      <path d="M 520 72 Q 500 150 520 228" fill="none" stroke="#c4b5fd" strokeWidth={6} />
      <line x1={150} y1={135} x2={170} y2={155} stroke="#c4b5fd" strokeWidth={5} />
      <rect x={145} y={30} width={30} height={40} rx={4} fill="rgba(196,181,253,0.25)" stroke="#c4b5fd" />
      {ys.map((y, i) => (
        <Ray key={y} d={`M 0 ${y} L ${510 + Math.abs(y - 145) * 0.12} ${y} L 160 145 L 160 40`} delay={i * 0.08} />
      ))}
      <text x={520} y={258} fill="#c4b5fd" fontSize={17} textAnchor="middle">Curved main mirror</text>
      <text x={160} y={185} fill="#c4b5fd" fontSize={17} textAnchor="middle">Small flat mirror</text>
      <text x={210} y={50} fill="#c4b5fd" fontSize={17}>Eyepiece</text>
    </g>
  )
}

export function TelescopesSlide() {
  const [kind, setKind] = useState<Kind>('reflector')
  const [d, setD] = useState(2.4)
  const gather = (d / 0.007) ** 2
  const resolution = ((1.22 * 550e-9) / d) * 206_265 // arcseconds

  return (
    <DemoSlide
      notesBeside
      kicker="Light & Telescopes · 4"
      title="Telescopes: giant light buckets"
      lead="A telescope's main job isn't to magnify: it's to collect light. The wider its lens or mirror, the fainter the things it can see and the sharper the detail."
      visual={
        <div className="rounded-2xl border border-space-700 bg-space-950/60 p-4">
          <svg viewBox="0 0 600 280" className="w-full" role="img" aria-label={kind === 'refractor' ? 'A refracting telescope bends light with a lens to a focus' : 'A reflecting telescope bounces light off a curved mirror to a focus'}>
            <text x={8} y={22} fill="var(--color-dim)" fontSize={17}>Light from a distant star →</text>
            {kind === 'refractor' ? <Refractor key="r" /> : <Reflector key="m" />}
          </svg>
          <div className="mt-4 flex items-end gap-6 overflow-hidden">
            <div className="text-center">
              <div className="mx-auto rounded-full bg-earth" style={{ width: 8, height: 8 }} />
              <div className="mt-1 text-xs text-dim">Eye</div>
            </div>
            <div className="text-center">
              <div className="mx-auto rounded-full border-2 border-sun bg-sun/20" style={{ width: Math.min(160, 8 * Math.sqrt(Math.sqrt(gather))), height: Math.min(160, 8 * Math.sqrt(Math.sqrt(gather))) }} />
              <div className="mt-1 text-xs text-dim">This telescope (not to scale)</div>
            </div>
            <p className="flex-1 text-lg">
              Collects <strong className="text-sun">{Math.round(gather).toLocaleString()}×</strong> more light than your eye.
            </p>
          </div>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <Segmented label="Type" value={kind} onChange={setKind} options={[{ value: 'refractor', label: 'Refractor (lens)' }, { value: 'reflector', label: 'Reflector (mirror)' }]} />
            <Slider label="Diameter of lens or mirror" value={toSlider(d)} min={0} max={1000} onChange={(v) => setD(fromSlider(v))} display={fmtD(d)} accent="var(--color-sun)" />
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button key={p.name} type="button" onClick={() => setD(p.d)} className="rounded-full border border-space-600 px-2.5 py-1 text-xs text-dim hover:text-star">{p.name}</button>
              ))}
            </div>
          </Panel>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label="Light collected" value={`${Math.round(gather).toLocaleString()}×`} hint="your eye" />
            <Stat label="Sharpest detail" value={resolution >= 1 ? `${resolution.toFixed(1)}″` : `${(resolution * 1000).toFixed(0)} milli-″`} hint="arcseconds (smaller = sharper)" />
          </Panel>
          <BasicOnly>
            <p className="text-dim">
              Galileo used a small lens telescope in 1609. Newton invented the mirror telescope in 1668. Today all the biggest telescopes use mirrors: big lenses sag and blur.
            </p>
          </BasicOnly>
          <Advanced title="The numbers">
            <p>Light-gathering power ∝ area ∝ D², so ratio = (D / 7 mm)².</p>
            <p className="mt-2">Diffraction limit θ ≈ 1.22 λ / D (radians). At λ = 550 nm: θ ≈ 0.138″ / D (D in m).</p>
            <p className="mt-2">On the ground, air turbulence blurs images to about 0.5–1″ unless adaptive optics correct it: another reason for space telescopes.</p>
          </Advanced>
        </>
      }
    />
  )
}
