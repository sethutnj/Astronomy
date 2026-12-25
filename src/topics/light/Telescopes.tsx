import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { Segmented, Slider } from '../../components/Controls'
import { DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'

type Kind = 'refractor' | 'reflector'

const PRESETS = [
  { name: bi('Your eye', 'உங்கள் கண்'), d: 0.007 },
  { name: bi('Binoculars', 'இருகண்ணோக்கி'), d: 0.05 },
  { name: bi('School telescope', 'பள்ளித் தொலைநோக்கி'), d: 0.114 },
  { name: bi('Hubble', 'ஹபிள்'), d: 2.4 },
  { name: bi('James Webb', 'ஜேம்ஸ் வெப்'), d: 6.5 },
  { name: bi('Keck', 'கெக்'), d: 10 },
  { name: bi('Extremely Large Telescope', 'மிகப் பெரும் தொலைநோக்கி (ELT)'), d: 39 },
]

const toSlider = (d: number) => (Math.log(d / 0.007) / Math.log(40 / 0.007)) * 1000
const fromSlider = (v: number) => 0.007 * Math.pow(40 / 0.007, v / 1000)
const fmtD = (d: number) => (d < 1 ? bi(`${(d * 100).toFixed(d < 0.1 ? 1 : 0)} cm`, `${(d * 100).toFixed(d < 0.1 ? 1 : 0)} செ.மீ`) : bi(`${d.toFixed(1)} m`, `${d.toFixed(1)} மீ`))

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
  const { t } = useLang()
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
      <text x={120} y={258} fill="#8cc8ff" fontSize={17} textAnchor="middle">{t('Objective lens', 'முதன்மை வில்லை')}</text>
      <text x={fx} y={60} fill="var(--color-dim)" fontSize={17} textAnchor="middle">{t('focus', 'குவியம்')}</text>
      <text x={592} y={190} fill="#8cc8ff" fontSize={17} textAnchor="end">{t('Eyepiece', 'கண்ணருகு வில்லை')}</text>
    </g>
  )
}

function Reflector() {
  const { t } = useLang()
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
      <text x={520} y={258} fill="#c4b5fd" fontSize={17} textAnchor="middle">{t('Curved main mirror', 'முதன்மை ஆடி')}</text>
      <text x={160} y={185} fill="#c4b5fd" fontSize={17} textAnchor="middle">{t('Small flat mirror', 'சிறு சமதள ஆடி')}</text>
      <text x={210} y={50} fill="#c4b5fd" fontSize={17}>{t('Eyepiece', 'கண்ணருகு வில்லை')}</text>
    </g>
  )
}

export function TelescopesSlide() {
  const { lang, t } = useLang()
  const [kind, setKind] = useState<Kind>('reflector')
  const [d, setD] = useState(2.4)
  const gather = (d / 0.007) ** 2
  const resolution = ((1.22 * 550e-9) / d) * 206_265 // arcseconds

  return (
    <DemoSlide
      notesBeside
      kicker="Light & Telescopes · 4"
      title={t('Telescopes: giant light buckets', 'தொலைநோக்கி: ஒளி சேகரிக்கும் வாளி')}
      lead={t("A telescope's main job isn't to magnify: it's to collect light. The wider its lens or mirror, the fainter the things it can see and the sharper the detail.", 'தொலைநோக்கியின் முதன்மை வேலை பெரிதாக்குவது அல்ல; ஒளியைச் சேகரிப்பது. வில்லையோ ஆடியோ அகலமானால், இன்னும் மங்கலான பொருட்களையும் இன்னும் நுண்ணிய விவரங்களையும் காணலாம்.')}
      visual={
        <div className="rounded-2xl border border-space-700 bg-space-950/60 p-4">
          <svg viewBox="0 0 600 280" className="w-full" role="img" aria-label={kind === 'refractor' ? t('A refracting telescope bends light with a lens to a focus', 'ஒளிவிலகல் தொலைநோக்கி வில்லையால் ஒளியைக் குவிக்கிறது') : t('A reflecting telescope bounces light off a curved mirror to a focus', 'எதிரொளிப்புத் தொலைநோக்கி வளைந்த ஆடியால் ஒளியைக் குவிக்கிறது')}>
            <text x={8} y={22} fill="var(--color-dim)" fontSize={17}>{t('Light from a distant star →', 'தொலைதூர விண்மீனின் ஒளி →')}</text>
            {kind === 'refractor' ? <Refractor key="r" /> : <Reflector key="m" />}
          </svg>
          <div className="mt-4 flex items-end gap-6 overflow-hidden">
            <div className="text-center">
              <div className="mx-auto rounded-full bg-earth" style={{ width: 8, height: 8 }} />
              <div className="mt-1 text-xs text-dim">{t('Eye', 'கண்')}</div>
            </div>
            <div className="text-center">
              <div className="mx-auto rounded-full border-2 border-sun bg-sun/20" style={{ width: Math.min(160, 8 * Math.sqrt(Math.sqrt(gather))), height: Math.min(160, 8 * Math.sqrt(Math.sqrt(gather))) }} />
              <div className="mt-1 text-xs text-dim">{t('This telescope (not to scale)', 'இந்தத் தொலைநோக்கி (உண்மை அளவல்ல)')}</div>
            </div>
            <p className="flex-1 text-lg">
              {lang === 'ta' ? <>உங்கள் கண்ணை விட <strong className="text-sun">{Math.round(gather).toLocaleString()}</strong> மடங்கு ஒளியைச் சேகரிக்கும்.</> : <>Collects <strong className="text-sun">{Math.round(gather).toLocaleString()}×</strong> more light than your eye.</>}
            </p>
          </div>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <Segmented label={t('Type', 'வகை')} value={kind} onChange={setKind} options={[{ value: 'refractor', label: t('Refractor (lens)', 'வில்லை வகை') }, { value: 'reflector', label: t('Reflector (mirror)', 'ஆடி வகை') }]} />
            <Slider label={t('Diameter of lens or mirror', 'வில்லை அல்லது ஆடியின் விட்டம்')} value={toSlider(d)} min={0} max={1000} onChange={(v) => setD(fromSlider(v))} display={t(...fmtD(d))} accent="var(--color-sun)" />
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button key={p.name[0]} type="button" onClick={() => setD(p.d)} className="rounded-full border border-space-600 px-2.5 py-1 text-xs text-dim hover:text-star">{t(...p.name)}</button>
              ))}
            </div>
          </Panel>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label={t('Light collected', 'சேகரிக்கும் ஒளி')} value={`${Math.round(gather).toLocaleString()}×`} hint={t('your eye', 'கண்ணுடன் ஒப்பிட்டால்')} />
            <Stat label={t('Sharpest detail', 'காணும் நுண்மை')} value={resolution >= 1 ? `${resolution.toFixed(1)}″` : t(`${(resolution * 1000).toFixed(0)} milli-″`, `${(resolution * 1000).toFixed(0)} மில்லி-″`)} hint={t('arcseconds (smaller = sharper)', 'வில்நொடி (குறைவு = கூர்மை)')} />
          </Panel>
          <BasicOnly>
            <p className="text-dim">
              {t('Galileo used a small lens telescope in 1609. Newton invented the mirror telescope in 1668. Today all the biggest telescopes use mirrors: big lenses sag and blur.', '1609-இல் கலிலியோ சிறிய வில்லைத் தொலைநோக்கியைப் பயன்படுத்தினார். 1668-இல் நியூட்டன் ஆடித் தொலைநோக்கியை உருவாக்கினார். இன்று மிகப்பெரியவை எல்லாம் ஆடி வகையே: பெரிய வில்லைகள் எடையால் வளைந்து படம் மங்கும்.')}
            </p>
          </BasicOnly>
          <Advanced title={t('The numbers', 'கணக்கு')}>
            <p>{t('Light-gathering power ∝ area ∝ D², so ratio = (D / 7 mm)².', 'ஒளி சேகரிப்பு ∝ பரப்பு ∝ D²; எனவே விகிதம் = (D / 7 மி.மீ)².')}</p>
            <p className="mt-2">{t('Diffraction limit θ ≈ 1.22 λ / D (radians). At λ = 550 nm: θ ≈ 0.138″ / D (D in m).', 'விளிம்பு விளைவு எல்லை θ ≈ 1.22 λ / D (ரேடியன்). λ = 550 nm எனில்: θ ≈ 0.138″ / D (D மீட்டரில்).')}</p>
            <p className="mt-2">{t('On the ground, air turbulence blurs images to about 0.5–1″ unless adaptive optics correct it: another reason for space telescopes.', 'தரையில் காற்றின் அசைவால் படம் சுமார் 0.5–1″ அளவுக்கு மங்கும்; தகவமை ஒளியியல் அதைச் சரிசெய்யலாம். விண்வெளித் தொலைநோக்கிகளுக்கு இதுவும் ஒரு காரணம்.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
