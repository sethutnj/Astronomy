import { useLang } from '../../hooks/useLang'
import { useState } from 'react'
import { PlayButton, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { MoonDisc } from '../../components/MoonDisc'
import { SpaceDefs, SunRays } from '../../components/SpaceDefs'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import { mod } from '../../lib/svg'
import { PHASES, SYNODIC_MONTH, litFraction, nearSide, phaseName } from './moon'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const CX = 300
const CY = 200
const OR = 140

const VIEW = [0, 0, 600, 400] as const

export function MoonPhasesSlide() {
  const { lang, t } = useLang()
  const [age, setAge] = useState(5)
  const [playing, setPlaying] = useState(false)
  usePlayLoop(playing, (dt) => setAge((a) => mod(a + dt * 3, SYNODIC_MONTH)))

  const angle = (age / SYNODIC_MONTH) * Math.PI * 2
  const mx = CX - OR * Math.cos(angle)
  const my = CY + OR * Math.sin(angle)
  const name = t(...phaseName(age))
  const lit = litFraction(angle)

  const items: Item[] = [
    // Seen from above the North Pole; sunlight comes from the left.
    { k: 'earth', x: CX, y: CY, r: 34, pitch: 90, tilt: 0, sun: [-1, 0, 0] },
    { k: 'moon', x: mx, y: my, r: 19, pitch: 90, turn: nearSide(angle), sun: [-1, 0, 0] },
    // The same Moon from Earth: at New Moon the Sun is behind it, at Full Moon behind us.
    { k: 'moon', x: 530, y: 106, r: 44, turn: 0, sun: [Math.sin(angle), 0, -Math.cos(angle)], night: 0.13, detail: 4 },
  ]

  return (
    <DemoSlide
      fact="moon-phases"
      kicker="Earth, Moon & Sun · 3"
      title={t('Why does the Moon change shape?', 'நிலாவின் வடிவம் ஏன் மாறுகிறது?')}
      lead={t('The Sun always lights half of the Moon. As the Moon orbits Earth, we see different amounts of that lit half.', 'சூரியன் எப்போதும் நிலாவின் ஒரு பாதிக்கு ஒளி தருகிறது. நிலா பூமியைச் சுற்றும்போது, அந்த ஒளிரும் பாதியின் வெவ்வேறு அளவுகளை நாம் பார்க்கிறோம்.')}
      visual={
        <Stage3D
          viewBox={VIEW}
          maxVh={60}
          className="w-full"
          label={t(`Moon at day ${age.toFixed(1)} of its cycle: ${name}, ${(lit * 100).toFixed(0)}% lit.`, `நிலாச் சுழற்சியின் நாள் ${age.toFixed(1)}: ${name}, ${(lit * 100).toFixed(0)}% ஒளிர்கிறது.`)}
          items={items}
          under={
            <>
              <circle cx={CX} cy={CY} r={OR} fill="none" stroke="var(--color-space-600)" strokeDasharray="5 6" />
              <line x1={CX} y1={CY} x2={mx} y2={my} stroke="rgba(255,255,255,0.25)" strokeDasharray="3 5" />
              <rect x={470} y={20} width={120} height={150} rx={14} fill="rgba(11,13,31,0.85)" stroke="var(--color-space-600)" />
            </>
          }
        >
          {(flat) => (<>
          <SpaceDefs id="mp" />
          <SunRays x1={10} x2={90} ys={[60, 130, 200, 270, 340]} />
          <text x={20} y={30} fill="var(--color-sun)" fontSize={15}>{t('Sunlight →', 'சூரிய ஒளி →')}</text>

          {/* Ghost positions of the 8 phases */}
          {PHASES.map((p) => {
            const a = (p.day / SYNODIC_MONTH) * Math.PI * 2
            // The Moon itself covers the marker it is passing
            if (Math.cos(a - angle) > 0.985) return null
            return (
              <circle
                key={p.day}
                cx={CX - OR * Math.cos(a)}
                cy={CY + OR * Math.sin(a)}
                r={5}
                fill="var(--color-space-600)"
                className="cursor-pointer"
                onClick={() => { setPlaying(false); setAge(p.day) }}
              >
                <title>{t(...p.name)}</title>
              </circle>
            )
          })}

          {/* Earth: lit on the Sun side */}
          {flat && <circle cx={CX} cy={CY} r={30} fill="#2a6fb0" />}
          {flat && <path d={`M ${CX} ${CY - 30} A 30 30 0 0 1 ${CX} ${CY + 30} Z`} fill="rgba(3,5,20,0.7)" />}
          <text x={CX} y={CY + 58} fill="var(--color-dim)" fontSize={15} textAnchor="middle">{t('Earth', 'பூமி')}</text>

          {/* Moon: the Sun-facing half is always lit */}
          {flat && <g transform={`translate(${mx} ${my})`}>
            <circle r={16} fill="#2a2b36" />
            <path d="M 0 -16 A 16 16 0 0 0 0 16 Z" fill="#eceadf" />
            <circle r={16} fill="none" stroke="rgba(255,255,255,0.3)" />
          </g>}
          <text x={mx} y={my - 28} fill="var(--color-star)" fontSize={15} textAnchor="middle">{t('Moon', 'நிலா')}</text>

          {/* View from Earth */}
          <g>
            <text x={530} y={42} fill="var(--color-dim)" fontSize={15} textAnchor="middle">{t('Seen from Earth', 'பூமியிலிருந்து')}</text>
            {flat && <MoonDisc angle={angle} r={42} cx={530} cy={104} />}
          </g>
          </>)}
        </Stage3D>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <div className="flex items-center justify-between">
              <Stat label={t("Moon's age", 'நிலாவின் வயது')} value={t(`Day ${age.toFixed(1)}`, `நாள் ${age.toFixed(1)}`)} hint={t(`of ${SYNODIC_MONTH} days`, `${SYNODIC_MONTH} நாட்களில்`)} />
              <PlayButton playing={playing} onToggle={() => setPlaying((p) => !p)} />
            </div>
            <Slider label={t('Days since New Moon', 'அமாவாசைக்குப் பின் நாட்கள்')} value={age} min={0} max={SYNODIC_MONTH} step={0.1} onChange={(v) => { setPlaying(false); setAge(v) }} display={age.toFixed(1)} accent="#eceadf" />
            <div className="grid grid-cols-4 gap-1.5">
              {PHASES.map((p) => (
                <button
                  key={p.day}
                  type="button"
                  onClick={() => { setPlaying(false); setAge(p.day) }}
                  className={`rounded-lg border px-1 py-1.5 text-xs leading-tight transition-[color,background-color,border-color,scale] duration-150 ease-snappy ${name === t(...p.name) ? 'border-star bg-space-700 text-star' : 'border-space-700 text-dim hover:text-star'}`}
                >
                  {t(...p.name)}
                </button>
              ))}
            </div>
          </Panel>
          <Callout color="#eceadf">
            {name} · {t(`${(lit * 100).toFixed(0)}% lit`, `${(lit * 100).toFixed(0)}% ஒளிர்கிறது`)}
          </Callout>
          <BasicOnly>
            <p className="text-dim">
              {lang === 'ta' ? <>கவனியுங்கள்: நிலாவின் பாதி <em>எப்போதும்</em> ஒளிர்கிறது. அந்தப் பாதியில் எவ்வளவு நம்மை நோக்கியுள்ளது என்பதே பிறையைத் தீர்மானிக்கிறது.</> : <>Notice: half of the Moon is <em>always</em> lit. The phase only depends on how much of that half faces us.</>}
            </p>
          </BasicOnly>
          <Advanced title={t('Two kinds of month', 'இரு வகை மாதங்கள்')}>
            <p>
              {lang === 'ta' ? <>நிலா பூமியைச் சுற்ற <strong className="text-star">27.3 நாட்கள்</strong> ஆகும் (விண்மீன் மாதம்). ஆனால் பிறைகள் <strong className="text-star">29.5 நாட்களுக்கு</strong> ஒருமுறை திரும்ப வரும் (பிறை மாதம்): அதற்குள் பூமியும் நகர்ந்துவிடுவதால், சூரியனுடன் மீண்டும் நேர்வர நிலா இன்னும் சற்றுத் தூரம் செல்ல வேண்டும்.</> : <>The Moon orbits Earth in <strong className="text-star">27.3 days</strong> (sidereal month), but phases repeat
              every <strong className="text-star">29.5 days</strong> (synodic month): Earth has moved along its orbit, so the
              Moon must go a bit further to line up with the Sun again.</>}
            </p>
            <p className="mt-2">{t('Lit fraction = (1 − cos θ) / 2, where θ is the Sun–Earth–Moon angle.', 'ஒளிரும் பங்கு = (1 − cos θ) / 2; இங்கே θ என்பது சூரியன்–பூமி–நிலா கோணம்.')}</p>
            <p className="mt-2">{t('The Moon is tidally locked: it spins once per orbit, so we always see the same face.', 'நிலா ஒருமுறை சுற்றும்போது ஒருமுறைதான் சுழல்கிறது; எனவே எப்போதும் அதன் ஒரே பக்கத்தையே பார்க்கிறோம்.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
