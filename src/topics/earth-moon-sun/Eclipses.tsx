import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import { Term } from '../../components/Term'
import { useState } from 'react'
import { Segmented, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { MoonDisc } from '../../components/MoonDisc'
import { SpaceDefs } from '../../components/SpaceDefs'
import { deg } from '../../lib/svg'
import type { Bi } from '../tamil/lib'
import { SYNODIC_MONTH, nearSide, phaseName } from './moon'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const MOON_TILT = 5.145 // degrees between the Moon's orbit and Earth's orbit

// Top view
const TX = 230
const TY = 150
const TR = 105
// Side view
const SY = 395
const EXAG = 9 // px per degree of ecliptic latitude (exaggerated so it's visible)

type Result = { kind: 'none' | 'solar' | 'lunar'; text: Bi; color: string }

/** Simplified eclipse check at the nearest New or Full Moon. */
function eclipseAt(age: number, beta: number): Result {
  const nearNew = age < 1 || age > SYNODIC_MONTH - 1
  const nearFull = Math.abs(age - SYNODIC_MONTH / 2) < 1
  const b = Math.abs(beta)
  if (nearNew) {
    if (b < 0.9) return { kind: 'solar', text: bi('Total (or annular) solar eclipse!', 'முழு (அல்லது வளைய) சூரிய கிரகணம்!'), color: '#fb923c' }
    if (b < 1.5) return { kind: 'solar', text: bi('Partial solar eclipse', 'பகுதி சூரிய கிரகணம்'), color: '#fbbf24' }
    return { kind: 'none', text: bi(`New Moon passes ${b.toFixed(1)}° ${beta > 0 ? 'above' : 'below'} the Sun: no eclipse`, `நிலா சூரியனுக்கு ${b.toFixed(1)}° ${beta > 0 ? 'மேலே' : 'கீழே'} கடக்கிறது: கிரகணம் இல்லை`), color: 'var(--color-dim)' }
  }
  if (nearFull) {
    if (b < 0.4) return { kind: 'lunar', text: bi('Total lunar eclipse: a red “blood Moon”!', 'முழு சந்திர கிரகணம்: சிவந்த நிலா!'), color: '#f87171' }
    if (b < 1.0) return { kind: 'lunar', text: bi('Partial lunar eclipse', 'பகுதி சந்திர கிரகணம்'), color: '#fca5a5' }
    return { kind: 'none', text: bi(`Full Moon passes ${b.toFixed(1)}° ${beta > 0 ? 'above' : 'below'} Earth's shadow: no eclipse`, `நிலா பூமியின் நிழலுக்கு ${b.toFixed(1)}° ${beta > 0 ? 'மேலே' : 'கீழே'} கடக்கிறது: கிரகணம் இல்லை`), color: 'var(--color-dim)' }
  }
  return { kind: 'none', text: bi('Eclipses can only happen at New Moon or Full Moon', 'அமாவாசையிலோ பௌர்ணமியிலோ மட்டுமே கிரகணம் நிகழும்'), color: 'var(--color-dim)' }
}

const VIEW = [0, 0, 600, 470] as const

export function EclipsesSlide() {
  const { lang, t } = useLang()
  const [age, setAge] = useState(0)
  const [node, setNode] = useState(40)
  const [tilted, setTilted] = useState<'on' | 'off'>('on')

  const angle = (age / SYNODIC_MONTH) * Math.PI * 2
  const beta = tilted === 'on' ? MOON_TILT * Math.sin(angle - deg(node)) : 0
  const result = eclipseAt(age, beta)

  const mx = TX - TR * Math.cos(angle)
  const my = TY + TR * Math.sin(angle)
  // Side view: project along the Sun–Earth line, lift by ecliptic latitude.
  const sx = TX - TR * Math.cos(angle)
  const sy = SY - beta * EXAG
  const nx = Math.cos(deg(node))
  const ny = Math.sin(deg(node))

  const total = result.text[0].startsWith('Total')
  const moonTint = result.kind === 'lunar' ? '#e8602c' : '#ffffff'

  const items: Item[] = [
    { k: 'sun', x: -40, y: TY, r: 58, detail: 2 },
    { k: 'earth', x: TX, y: TY, r: 23, pitch: 90, tilt: 0, sun: [-1, 0, 0] },
    { k: 'moon', x: mx, y: my, r: 11, pitch: 90, turn: nearSide(angle), sun: [-1, 0, 0], night: 0.12, tint: moonTint, detail: 1 },
    ...(result.kind === 'solar'
      ? ([
          { k: 'sun', x: 530, y: 107, r: 36, detail: 2 },
          { k: 'moon', x: 530, y: 107 - (total ? 0 : Math.sign(beta) * 26), r: total ? 37 : 36, z: 60, turn: 0, sun: [0, 0, -1], night: 0.02, detail: 3 },
        ] as const)
      : ([{ k: 'moon', x: 530, y: 107, r: 38, turn: 0, sun: [Math.sin(angle), 0, -Math.cos(angle)], night: 0.03, tint: moonTint, detail: 4 }] as const)),
    { k: 'sun', x: -20, y: SY, r: 47, detail: 2 },
    { k: 'earth', x: TX, y: SY, r: 19, sun: [-1, 0, 0] },
    { k: 'moon', x: sx, y: sy, r: 9, z: 40 * Math.sin(angle), turn: nearSide(angle), sun: [-1, 0, 0], night: 0.12, tint: moonTint, detail: 1 },
  ]

  return (
    <DemoSlide
      kicker="Earth, Moon & Sun · 4"
      title={t('Eclipses: when shadows line up', 'கிரகணம்: நிழல்கள் நேர்வரும்போது')}
      lead={<>{lang === 'ta' ? <>நிலாவின் நிழல் பூமியில் விழும்போது சூரிய <Term id="eclipse">கிரகணம்</Term>. நிலா பூமியின் நிழலுக்குள் செல்லும்போது சந்திர கிரகணம். அப்படியானால் ஏன் ஒவ்வொரு மாதமும் நிகழ்வதில்லை?</> : <>A solar <Term id="eclipse">eclipse</Term> happens when the Moon's shadow falls on Earth. A lunar eclipse happens when the Moon moves into Earth's shadow. So why not every month?</>}</>}
      visual={
        <Stage3D
          viewBox={VIEW}
          maxVh={64}
          className="w-full"
          label={t(...result.text)}
          items={items}
          under={
            <>
              <SpaceDefs id="ec" />
              <circle cx={-30} cy={TY} r={80} fill="url(#ec-glow)" />
              {/* Shadows of Earth and Moon, from above */}
              <path d={`M ${TX} ${TY - 20} L ${TX + 260} ${TY - 6} L ${TX + 260} ${TY + 6} L ${TX} ${TY + 20} Z`} fill="rgba(0,0,0,0.55)" />
              <path d={`M ${mx} ${my - 7} L ${mx + 150} ${my - 1} L ${mx + 150} ${my + 1} L ${mx} ${my + 7} Z`} fill="rgba(0,0,0,0.6)" />
              <circle cx={TX} cy={TY} r={TR} fill="none" stroke="var(--color-space-600)" strokeDasharray="5 6" />
              <rect x={461} y={30} width={138} height={140} rx={14} fill="rgba(11,13,31,0.85)" stroke="var(--color-space-600)" />
              {/* The Sun's corona shows around the dark Moon */}
              {result.kind === 'solar' && <circle cx={530} cy={107} r={58} fill="url(#ec-glow)" />}
              {/* The same shadows, edge-on */}
              <rect x={TX} y={SY - 16} width={360} height={32} fill="rgba(0,0,0,0.5)" />
              <rect x={sx} y={sy - 6} width={Math.max(0, 600 - sx)} height={12} fill="rgba(0,0,0,0.55)" />
              <line x1={30} y1={SY} x2={590} y2={SY} stroke="rgba(255,255,255,0.15)" strokeDasharray="4 6" />
            </>
          }
        >
          {(flat) => (<>
          {/* ---------- Top view ---------- */}
          <text x={10} y={22} fill="var(--color-dim)" fontSize={18}>{t('Seen from above', 'மேலிருந்து பார்க்கும்போது')}</text>
          {flat && <circle cx={-40} cy={TY} r={55} fill="var(--color-sun)" />}
          {/* Moon's orbit, node line */}
          {tilted === 'on' && (
            <>
              <line x1={TX - nx * (TR + 25)} y1={TY + ny * (TR + 25)} x2={TX + nx * (TR + 25)} y2={TY - ny * (TR + 25)} stroke="var(--color-nebula)" strokeWidth={2} strokeDasharray="8 5" />
              <text x={TX + nx * (TR + 32)} y={TY - ny * (TR + 32)} fill="var(--color-nebula)" fontSize={18} textAnchor="middle">{t('node', 'கணு')}</text>
            </>
          )}
          {flat && <circle cx={TX} cy={TY} r={20} fill="#2a6fb0" />}
          {flat && <path d={`M ${TX} ${TY - 20} A 20 20 0 0 1 ${TX} ${TY + 20} Z`} fill="rgba(3,5,20,0.7)" />}
          {flat && <circle cx={mx} cy={my} r={8} fill={moonTint} />}
          <text x={TX} y={TY + 44} fill="var(--color-dim)" fontSize={18} textAnchor="middle">{t('Earth', 'பூமி')}</text>

          {/* View from Earth inset */}
          <text x={530} y={50} fill="var(--color-dim)" fontSize={18} textAnchor="middle">{t('Seen from Earth', 'பூமியிலிருந்து')}</text>
          {!flat ? null : result.kind === 'solar' ? (
            <g>
              <circle cx={530} cy={105} r={36} fill="var(--color-sun)" />
              <circle cx={530} cy={total ? 105 : 105 - Math.sign(beta) * 26} r={total ? 37 : 36} fill="#0b0d1f" />
            </g>
          ) : (
            <MoonDisc angle={angle} r={36} cx={530} cy={105} tint={moonTint} />
          )}

          {/* ---------- Side view ---------- */}
          <line x1={0} y1={300} x2={600} y2={300} stroke="var(--color-space-700)" />
          <text x={10} y={322} fill="var(--color-dim)" fontSize={18}>{t('Seen edge-on (tilt exaggerated)', 'பக்கவாட்டில் (சாய்வு மிகைப்படுத்தப்பட்டது)')}</text>
          {flat && <circle cx={-20} cy={SY} r={45} fill="var(--color-sun)" />}
          <text x={585} y={SY - 8} fill="var(--color-dim)" fontSize={18} textAnchor="end">{t("Earth's orbit plane", 'பூமியின் பாதைத் தளம்')}</text>
          {flat && <circle cx={TX} cy={SY} r={16} fill="#2a6fb0" />}
          {flat && <circle cx={sx} cy={sy} r={7} fill={moonTint} />}
          {tilted === 'on' && (
            <line x1={TX - 140} y1={SY + 140 * Math.tan(deg(MOON_TILT)) * 1.6} x2={TX + 140} y2={SY - 140 * Math.tan(deg(MOON_TILT)) * 1.6} stroke="var(--color-nebula)" strokeOpacity={0.35} strokeDasharray="3 5" />
          )}
          </>)}
        </Stage3D>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Stat label={t('Moon phase', 'நிலாவின் நிலை')} value={t(...phaseName(age))} />
              <Stat label={t("Height above Earth's orbit", 'பூமியின் பாதைக்கு மேல்')} value={`${beta >= 0 ? '+' : ''}${beta.toFixed(1)}°`} />
            </div>
            <Slider label={t("Moon's position (days since New Moon)", 'நிலாவின் இடம் (அமாவாசைக்குப் பின் நாட்கள்)')} value={age} min={0} max={SYNODIC_MONTH} step={0.05} onChange={setAge} display={age.toFixed(1)} accent="#eceadf" />
            <div className="flex gap-2">
              <button type="button" onClick={() => setAge(0)} className="flex-1 rounded-lg border border-space-600 py-1.5 text-sm text-dim hover:text-star">{t('Go to New Moon', 'அமாவாசைக்குச் செல்')}</button>
              <button type="button" onClick={() => setAge(SYNODIC_MONTH / 2)} className="flex-1 rounded-lg border border-space-600 py-1.5 text-sm text-dim hover:text-star">{t('Go to Full Moon', 'பௌர்ணமிக்குச் செல்')}</button>
            </div>
            <Segmented
              label={t("Moon's orbit tilt", 'நிலாப் பாதையின் சாய்வு')}
              value={tilted}
              onChange={setTilted}
              options={[
                { value: 'on', label: t('Real: 5° tilt', 'உண்மை: 5° சாய்வு') },
                { value: 'off', label: t('Imaginary: no tilt', 'கற்பனை: சாய்வில்லை') },
              ]}
            />
            {tilted === 'on' && (
              <Slider label={t('Direction of node line (changes through the year)', 'கணுக்கோட்டின் திசை (ஆண்டு முழுவதும் மாறும்)')} value={node} min={0} max={360} onChange={setNode} display={`${node}°`} />
            )}
          </Panel>
          <Callout color={result.color}>{t(...result.text)}</Callout>
          <BasicOnly>
            <p className="text-dim">
              {lang === 'ta' ? <>நிலாவின் பாதை சுமார் 5° சாய்ந்துள்ளதால், அது பெரும்பாலும் சூரியன்–பூமி கோட்டுக்குச் சற்று மேலேயோ கீழேயோ கடந்துவிடும். இரு பாதைகளும் வெட்டும் <span className="text-nebula">கணுவின்</span> அருகே அமாவாசையோ பௌர்ணமியோ வந்தால்தான் கிரகணம்.</> : <>The Moon's orbit is tilted by about 5°, so usually it passes just above or below the Sun–Earth line. Eclipses
              only happen when New or Full Moon falls near a <span className="text-nebula">node</span>: where the two orbits cross.</>}
            </p>
          </BasicOnly>
          <Advanced title={t('Eclipse seasons', 'கிரகணப் பருவங்கள்')}>
            <p>
              {t('The nodes line up with the Sun about every 173 days, giving two “eclipse seasons” a year, each about 35 days long. At least 2 and at most 5 solar eclipses happen each year.', 'கணுக்கள் சுமார் 173 நாட்களுக்கு ஒருமுறை சூரியனுடன் நேர்வருகின்றன; எனவே ஆண்டுக்கு இரு “கிரகணப் பருவங்கள்”, ஒவ்வொன்றும் சுமார் 35 நாட்கள். ஆண்டுக்குக் குறைந்தது 2, அதிகபட்சம் 5 சூரிய கிரகணங்கள் நிகழும்.')}
            </p>
            <p className="mt-2">
              {t("Total vs annular: the Moon's distance varies (≈356,000–406,000 km), so its apparent size can be slightly larger or smaller than the Sun's.", 'முழுக் கிரகணமா, வளையமா: நிலாவின் தொலைவு மாறுவதால் (≈3,56,000–4,06,000 கி.மீ), அது சூரியனை விடச் சற்றுப் பெரியதாகவோ சிறியதாகவோ தெரியும்.')}
            </p>
          </Advanced>
        </>
      }
    />
  )
}
