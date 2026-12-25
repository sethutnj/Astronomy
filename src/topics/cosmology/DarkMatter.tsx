import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import { useState } from 'react'
import { PlayButton, Segmented } from '../../components/Controls'
import { Callout, DemoSlide, Panel } from '../../components/DemoSlide'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import { seeded } from '../stars/physics'

const R_MAX = 30 // kpc
const RD = 3 // disc scale length, kpc
const K_DISC = 108_000 // so the visible-only curve peaks near 180 km/s
const V0 = 170
const RC = 5

/** Orbital speed (km/s) at radius r (kpc), from the visible disc alone or with the halo added. */
function speed(r: number, halo: boolean) {
  const x = Math.max(r, 0.05) / RD
  const vDisc2 = (K_DISC * (1 - (1 + x) * Math.exp(-x))) / x
  const vHalo2 = halo ? V0 * V0 * (1 - (RC / Math.max(r, 0.05)) * Math.atan(r / RC)) : 0
  return Math.sqrt(vDisc2 + vHalo2)
}

const STARS = (() => {
  const rnd = seeded(7)
  return Array.from({ length: 140 }, (_, i) => ({ r: 1 + (i / 140) * (R_MAX - 2) + rnd() * 0.8, a0: rnd() * Math.PI * 2, big: rnd() < 0.08 }))
})()

const MEASURED = Array.from({ length: 14 }, (_, i) => {
  const r = 2 + i * 2
  return { r, v: speed(r, true) + Math.sin(i * 2.7) * 8 }
})

const PIE = [
  { label: bi('Ordinary matter', 'சாதாரணப் பொருள்'), pct: 5, color: '#fbbf24', note: bi('stars, planets, gas, you', 'விண்மீன்கள், கோள்கள், வாயு, நீங்கள்') },
  { label: bi('Dark matter', 'இருண்ட பொருள்'), pct: 27, color: '#a78bfa', note: bi('invisible, but has gravity', 'கண்ணுக்குத் தெரியாது; ஈர்ப்பு உண்டு') },
  { label: bi('Dark energy', 'இருண்ட ஆற்றல்'), pct: 68, color: '#38bdf8', note: bi('speeds up the expansion', 'விரிவாக்கத்தை வேகப்படுத்துகிறது') },
]

const PIE_ARCS = PIE.map((p, i) => {
  const before = PIE.slice(0, i).reduce((sum, q) => sum + q.pct, 0)
  return { ...p, start: before / 100, end: (before + p.pct) / 100 - 0.004 }
})

function arc(start: number, end: number, r: number, cx: number, cy: number) {
  const s = start * 2 * Math.PI - Math.PI / 2
  const e = end * 2 * Math.PI - Math.PI / 2
  const large = end - start > 0.5 ? 1 : 0
  return `M ${cx + r * Math.cos(s)} ${cy + r * Math.sin(s)} A ${r} ${r} 0 ${large} 1 ${cx + r * Math.cos(e)} ${cy + r * Math.sin(e)}`
}

type Mode = 'visible' | 'halo'

const VIEW = [0, 0, 640, 340] as const
/** Only the bulge is solid: the stars of the disk must be free to turn at different speeds. */
const CORE: Item[] = [{ k: 'galaxy', type: 'E0', x: 160, y: 170, r: 32 }]

export function DarkMatterSlide() {
  const { lang, t } = useLang()
  const [mode, setMode] = useState<Mode>('visible')
  const [playing, setPlaying] = useState(true)
  const [time, setT] = useState(0)
  usePlayLoop(playing, (dt) => setT((v) => v + dt))
  const halo = mode === 'halo'

  const gx = 160
  const gy = 170
  const gs = 140 / R_MAX
  const px = (r: number) => 340 + (r / R_MAX) * 280
  const py = (v: number) => 300 - (v / 360) * 280
  const curve = (h: boolean) => Array.from({ length: 60 }, (_, i) => { const r = ((i + 1) / 60) * R_MAX; return `${i ? 'L' : 'M'} ${px(r)} ${py(speed(r, h))}` }).join(' ')

  return (
    <DemoSlide
      kicker="Cosmology · 3"
      title={t('Dark matter and dark energy', 'இருண்ட பொருளும் இருண்ட ஆற்றலும்')}
      lead={<>{lang === 'ta' ? <>திரளின் விளிம்பிலுள்ள விண்மீன்கள், நாம் காணும் பொருளின் ஈர்ப்புக்கு மிஞ்சிய வேகத்தில் சுற்றுகின்றன. கண்ணுக்குத் தெரியாத ஏதோ ஒன்று கூடுதல் ஈர்ப்பைத் தருகிறது: <Term id="dark-matter">இருண்ட பொருள்</Term>. இரு காட்சிகளையும் மாற்றி வெளி விண்மீன்களைக் கவனியுங்கள்.</> : <>Stars at the edge of a galaxy orbit far too fast for the matter we can see. Something invisible adds extra gravity: <Term id="dark-matter">dark matter</Term>. Switch between the two pictures and watch the outer stars.</>}</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-[#03040b] p-3">
          <Stage3D
            viewBox={VIEW}
            className="w-full"
            label={t('Galaxy rotation and rotation-curve graph', 'திரளின் சுழற்சியும் வேக வரைபடமும்')}
            items={CORE}
            under={
              <>
            <defs>
              <radialGradient id="dm-core"><stop offset="0%" stopColor="#fde68a" /><stop offset="100%" stopColor="#fde68a" stopOpacity={0} /></radialGradient>
              <radialGradient id="dm-halo"><stop offset="0%" stopColor="#a78bfa" stopOpacity={0.35} /><stop offset="100%" stopColor="#a78bfa" stopOpacity={0} /></radialGradient>
            </defs>
            {halo && <circle cx={gx} cy={gy} r={165} fill="url(#dm-halo)" />}
              </>
            }
          >
            {(flat) => (<>
            {flat && <circle cx={gx} cy={gy} r={40} fill="url(#dm-core)" />}
            {STARS.map((s, i) => {
              // Angle advanced by angular speed v/r (scaled for display)
              const a = s.a0 + (time * speed(s.r, halo) * 0.04) / s.r
              return <circle key={i} cx={gx + s.r * gs * Math.cos(a)} cy={gy + s.r * gs * Math.sin(a)} r={s.big ? 2.4 : 1.4} fill={s.r > 20 ? '#93c5fd' : '#fff'} opacity={0.9} />
            })}
            {/* Graph */}
            <line x1={px(0)} y1={py(0)} x2={px(R_MAX)} y2={py(0)} stroke="var(--color-space-600)" />
            <line x1={px(0)} y1={py(0)} x2={px(0)} y2={py(360)} stroke="var(--color-space-600)" />
            <path d={curve(false)} fill="none" stroke="#fbbf24" strokeWidth={halo ? 1.5 : 3} strokeDasharray={halo ? '5 4' : undefined} />
            {halo && <path d={curve(true)} fill="none" stroke="#a78bfa" strokeWidth={3} />}
            {MEASURED.map((m) => <circle key={m.r} cx={px(m.r)} cy={py(m.v)} r={4} fill="#fff" />)}
            <text x={px(15)} y={330} fill="var(--color-dim)" fontSize={17} textAnchor="middle">{t('distance from centre →', 'மையத்திலிருந்து தொலைவு →')}</text>
            <text x={px(0) - 10} y={py(180)} fill="var(--color-dim)" fontSize={17} textAnchor="middle" transform={`rotate(-90 ${px(0) - 10} ${py(180)})`}>{t('orbit speed', 'சுற்றும் வேகம்')}</text>
            <text x={px(R_MAX)} y={py(350)} fill="#fff" fontSize={17} textAnchor="end">{t('● measured', '● அளந்தது')}</text>
            <text x={px(R_MAX)} y={py(325)} fill="#fbbf24" fontSize={17} textAnchor="end">{t('— visible matter only', '— காணும் பொருள் மட்டும்')}</text>
            {halo && <text x={px(R_MAX)} y={py(300)} fill="#a78bfa" fontSize={17} textAnchor="end">{t('— with dark matter halo', '— இருண்ட பொருளுடன்')}</text>}
          </>)}
          </Stage3D>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-3">
            <Segmented<Mode> label={t('Gravity from', 'ஈர்ப்பு தருவது')} value={mode} onChange={setMode} options={[{ value: 'visible', label: t('Visible matter only', 'காணும் பொருள் மட்டும்') }, { value: 'halo', label: t('+ Dark matter', '+ இருண்ட பொருள்') }]} />
            <PlayButton playing={playing} onToggle={() => setPlaying((p) => !p)} />
          </Panel>
          <Callout color={halo ? '#a78bfa' : '#fbbf24'}>{halo ? t('Now the model matches the measurements', 'இப்போது மாதிரி அளவீடுகளுடன் பொருந்துகிறது') : t('Prediction: outer stars should crawl. Measured: they don’t!', 'கணிப்பு: வெளி விண்மீன்கள் மெதுவாக நகர வேண்டும். அளந்தது: அப்படி இல்லை!')}</Callout>
          <Panel>
            <h2 className="mb-2 font-semibold">{t('What is the Universe made of?', 'பிரபஞ்சம் எதனால் ஆனது?')}</h2>
            <div className="flex items-center gap-4">
              <svg viewBox="0 0 120 120" className="w-28 shrink-0" role="img" aria-label={t('5% ordinary matter, 27% dark matter, 68% dark energy', '5% சாதாரணப் பொருள், 27% இருண்ட பொருள், 68% இருண்ட ஆற்றல்')}>
                {PIE_ARCS.map((p) => (
                  <path key={p.label[0]} d={arc(p.start, p.end, 45, 60, 60)} fill="none" stroke={p.color} strokeWidth={22} />
                ))}
              </svg>
              <ul className="space-y-1 text-sm">
                {PIE.map((p) => (
                  <li key={p.label[0]}><span className="font-semibold" style={{ color: `color-mix(in srgb, ${p.color} var(--ink), #05060f)` }}>{p.pct}% {t(...p.label)}</span><span className="block text-dim">{t(...p.note)}</span></li>
                ))}
              </ul>
            </div>
          </Panel>
          <BasicOnly>
            <Panel><p className="text-dim">{lang === 'ta' ? <>நாம் இதுவரை கண்ட அனைத்தும் (ஒவ்வொரு விண்மீனும், கோளும், மனிதரும்) பிரபஞ்சத்தில் சுமார் 5% மட்டுமே. மீதி <Term id="dark-energy">இருண்ட ஆற்றலும்</Term> இருண்ட பொருளும்; அவை என்ன என்று இன்னும் யாருக்கும் தெரியாது.</> : <>Everything we have ever seen (every star, planet and person) is only about 5% of the Universe. The rest is <Term id="dark-energy">dark energy</Term> and dark matter, and nobody yet knows what they are.</>}</p></Panel>
          </BasicOnly>
          <Advanced title={t('The evidence', 'சான்றுகள்')}>
            <p>{t('For a circular orbit, v = √(GM(r)/r). If most mass were in the bright centre, v would fall as 1/√r far out (like the planets). Flat curves mean M(r) keeps growing with r. Gravitational lensing, the CMB and galaxy clusters agree. Dark energy was found in 1998 from distant supernovae: the expansion is accelerating.', 'வட்டப் பாதையில் v = √(GM(r)/r). பெரும்பாலான நிறை மையத்தில் இருந்தால், தொலைவில் v ஆனது 1/√r ஆகக் குறையும் (கோள்களைப் போல). தட்டையான வளைகோடு, r கூடக்கூட M(r) கூடுவதைக் காட்டுகிறது. ஈர்ப்பு வில்லை விளைவு, CMB, திரள் கொத்துகளும் இதையே காட்டுகின்றன. 1998-இல் தொலைதூர மீயொளிர் வெடிப்புகளால் இருண்ட ஆற்றல் கண்டறியப்பட்டது: விரிவாக்கம் வேகமடைகிறது.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
