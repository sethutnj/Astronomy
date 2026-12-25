import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import { EASE_OUT } from '../../lib/motion'
import { motion } from 'framer-motion'
import { useId, useState } from 'react'
import { DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { PLANETS } from './planets'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const BODIES = [
  ...PLANETS.slice(0, 3).map((p) => ({ id: p.id, name: p.name, color: p.color, g: p.gravity })),
  { id: 'moon', name: bi('Moon', 'நிலா'), color: '#d6d3c9', g: 1.62 },
  ...PLANETS.slice(3).map((p) => ({ id: p.id, name: p.name, color: p.color, g: p.gravity })),
]
const EARTH_G = 9.81
const EARTH_JUMP = 0.5 // metres

const VIEW = [0, 0, 220, 340] as const

/** A darker version of a #rrggbb colour. */
const shade = (hex: string) => `#${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.72).toString(16).padStart(2, '0')).join('')}`

function Jumper({ g, color }: { g: number; color: string }) {
  const { t } = useLang()
  const height = EARTH_JUMP * (EARTH_G / g) // metres
  const airTime = 2 * Math.sqrt((2 * height) / g)
  const pxPerM = 70
  const jumpPx = Math.min(height * pxPerM, 260)
  const items: Item[] = [
    { k: 'ground', y: 312, horizon: 284, colors: [color, shade(color)] },
    { k: 'person', x: 130, y: 306, h: 74, color: '#ff5d73', jump: jumpPx, air: Math.min(airTime, 6) },
  ]
  return (
    <Stage3D viewBox={VIEW} maxVh={52} lift={260} label={t(`A jump of ${height.toFixed(2)} metres`, `${height.toFixed(2)} மீட்டர் தாவல்`)} items={items} className="w-full">
      {(flat) => (<>
        {flat && <rect x={0} y={300} width={220} height={40} fill={color} opacity={0.6} />}
        {[1, 2, 3].map((m) => (
          <g key={m}>
            <line x1={10} y1={300 - m * pxPerM} x2={30} y2={300 - m * pxPerM} stroke="var(--color-space-600)" />
            <text x={34} y={304 - m * pxPerM} fill="var(--color-dim)" fontSize={18}>{m} {t('m', 'மீ')}</text>
          </g>
        ))}
        {flat && <circle cx={130} cy={238 - jumpPx} r={10} fill="#ff5d73" />}
        {flat && <path d={`M130 ${248 - jumpPx}v30l-10 22m10-22l10 22m-24-56l14 12l14-12`} stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" />}
      </>)}
    </Stage3D>
  )
}

export function WeightSlide() {
  const { lang, t } = useLang()
  const [mass, setMass] = useState(50)
  const [selected, setSelected] = useState('moon')
  const inputId = useId()
  const body = BODIES.find((b) => b.id === selected) ?? BODIES[2]
  const maxReading = Math.max(...BODIES.map((b) => (mass * b.g) / EARTH_G))
  const jump = EARTH_JUMP * (EARTH_G / body.g)

  return (
    <DemoSlide
      fact="weight"
      kicker="The Solar System · 3"
      title={t('Your weight on other worlds', 'பிற உலகங்களில் உங்கள் எடை')}
      lead={t('Every world pulls with a different strength of gravity. Your body stays the same, but a bathroom scale would read differently, and you could jump higher or lower.', 'ஒவ்வொரு உலகின் ஈர்ப்பும் வெவ்வேறு. உங்கள் உடல் மாறாது; ஆனால் எடைக்கருவி வேறு எண்ணைக் காட்டும், நீங்கள் தாவும் உயரமும் மாறும்.')}
      visual={
        <div data-whole className="grid items-center gap-4 rounded-2xl border border-space-700 bg-space-950/60 p-4 sm:grid-cols-[1fr_200px] lg:grid-cols-[1fr_250px]">
          <ul className="space-y-1.5" aria-label={t('Scale reading on each world', 'ஒவ்வொரு உலகிலும் எடைக்கருவி காட்டும் எண்')}>
            {BODIES.map((b) => {
              const reading = (mass * b.g) / EARTH_G
              const active = b.id === selected
              return (
                <li key={b.id}>
                  <button type="button" onClick={() => setSelected(b.id)} className={`grid w-full grid-cols-[5.5rem_1fr_5.75rem] items-center gap-3 rounded-lg px-2 py-1 text-left transition-[color,background-color,border-color,scale] duration-150 ease-snappy active:scale-[0.99] ${active ? 'bg-space-700' : 'hover:bg-space-800'}`} aria-pressed={active}>
                    <span className={active ? 'font-semibold text-star' : 'text-dim'}>{t(...b.name)}</span>
                    <span className="h-4 overflow-hidden rounded-full bg-space-800">
                      {/* scaleX instead of width: no layout work while the bars move. */}
                      <motion.span className="block h-full w-full origin-left rounded-full" style={{ background: b.color }} initial={false} animate={{ scaleX: reading / maxReading }} transition={{ duration: 0.25, ease: EASE_OUT }} />
                    </span>
                    <span className="text-right font-mono text-sm whitespace-nowrap tabular-nums">{reading.toFixed(1)} {t('kg', 'கிலோ')}</span>
                  </button>
                </li>
              )
            })}
          </ul>
          <div className="flex flex-col items-center">
            <div className="text-sm text-dim">{t(`Jumping on ${body.name[0]}`, `தாவல்: ${body.name[1]}`)}</div>
            <Jumper g={body.g} color={body.color} />
          </div>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-3">
            <label htmlFor={inputId} className="block text-sm font-medium text-dim">{t('What a scale shows you on Earth', 'பூமியில் உங்கள் எடை')}</label>
            <div className="flex items-center gap-2">
              <input
                id={inputId}
                type="number"
                min={1}
                max={300}
                value={mass}
                onChange={(e) => setMass(Math.min(300, Math.max(1, Number(e.target.value) || 1)))}
                className="w-28 rounded-lg border border-space-600 bg-space-950 px-3 py-2 text-xl font-semibold text-star"
              />
              <span className="text-dim">{t('kg', 'கிலோ')}</span>
            </div>
          </Panel>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label={t(`Scale on ${body.name[0]}`, `எடை: ${body.name[1]}`)} value={t(`${((mass * body.g) / EARTH_G).toFixed(1)} kg`, `${((mass * body.g) / EARTH_G).toFixed(1)} கிலோ`)} />
            <Stat label={t('Gravity', 'ஈர்ப்பு')} value={t(`${body.g} m/s²`, `${body.g} மீ/வி²`)} hint={t(`${(body.g / EARTH_G).toFixed(2)} × Earth`, `பூமியைப் போல் ${(body.g / EARTH_G).toFixed(2)} மடங்கு`)} />
            <Stat label={t('A 0.5 m jump becomes', '0.5 மீ தாவல் ஆவது')} value={t(`${jump.toFixed(2)} m`, `${jump.toFixed(2)} மீ`)} />
            <Stat label={t('Time in the air', 'காற்றில் இருக்கும் நேரம்')} value={t(`${(2 * Math.sqrt((2 * jump) / body.g)).toFixed(1)} s`, `${(2 * Math.sqrt((2 * jump) / body.g)).toFixed(1)} வி`)} />
          </Panel>
          <BasicOnly>
            <p className="text-dim">{lang === 'ta' ? <>உங்கள் <em>நிறை</em> (உங்களில் உள்ள பொருளின் அளவு) எங்கும் மாறாது. <em>எடை</em> என்பது ஈர்ப்பு அதை இழுக்கும் விசை.</> : <>Your <em>mass</em> (how much of you there is) never changes. Your <em>weight</em> is how hard gravity pulls on it.</>}</p>
          </BasicOnly>
          <Advanced title={t('Where gravity comes from', 'ஈர்ப்பின் அளவு எதைச் சார்ந்தது')}>
            <p>{t("Weight W = m·g. Surface gravity g = GM / r², so it depends on both the planet's mass M and radius r.", 'எடை W = m·g. மேற்பரப்பு ஈர்ப்பு g = GM / r²; எனவே அது கோளின் நிறை M, ஆரம் r இரண்டையும் சார்ந்தது.')}</p>
            <p className="mt-2">{t("Saturn is 95× Earth's mass but its cloud-top gravity is only about 1.06× Earth's, because it is so wide.", 'சனியின் நிறை பூமியைப் போல் 95 மடங்கு; ஆனால் அது மிக அகலமானதால் மேகமட்ட ஈர்ப்பு பூமியைப் போல் சுமார் 1.06 மடங்கே.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
