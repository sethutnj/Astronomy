import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import { taBig } from '../../lib/format'
import type { Bi } from '../tamil/lib'
import { motion } from 'framer-motion'
import { EASE_OUT } from '../../lib/motion'
import { useState } from 'react'
import { Slider } from '../../components/Controls'
import { DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { StageArt, type StageKind } from './StageArt'
import { stageItems } from './stageItems'
import { Stage3D } from '../../components/lowpoly/Stage3D'

type Stage = { name: Bi; kind: StageKind; color?: string; size?: number; time: Bi; text: Bi }

const NEBULA: Stage = {
  name: bi('Nebula', 'நெபுலா'), kind: 'nebula', time: bi('millions of years', 'பல லட்சம் ஆண்டுகள்'),
  text: bi('A huge cloud of gas (mostly hydrogen) and dust. Gravity pulls a clump of it together.', 'வாயுவும் (பெரும்பாலும் ஹைட்ரஜன்) தூசும் கொண்ட மிகப்பெரிய மேகம். ஈர்ப்பு அதன் ஒரு பகுதியை ஒன்றாக இழுக்கிறது.'),
}
const PROTOSTAR: Stage = {
  name: bi('Protostar', 'முன்விண்மீன்'), kind: 'protostar', time: bi('~100,000 years to millions of years', 'சுமார் 1 லட்சம் முதல் பல லட்சம் ஆண்டுகள்'),
  text: bi('The collapsing clump heats up. When its core reaches about 10 million °C, nuclear fusion switches on and a star is born.', 'சுருங்கும் வாயு வெப்பமடைகிறது. மையம் சுமார் 1 கோடி °C-ஐ எட்டும்போது அணுக்கரு இணைவு தொடங்கி, ஒரு விண்மீன் பிறக்கிறது.'),
}

type Path = { label: Bi; range: Bi; stages: Stage[] }

function pathFor(mass: number): Path {
  if (mass < 0.5)
    return {
      label: bi('Red dwarf', 'செங்குறுமீன்'), range: bi('less than 0.5 × the Sun', 'சூரியனில் 0.5-க்கும் குறைவு'),
      stages: [
        NEBULA, PROTOSTAR,
        { name: bi('Red dwarf', 'செங்குறுமீன்'), kind: 'star', color: '#ff7a45', size: 0.8, time: bi('up to trillions of years', 'பல லட்சம் கோடி ஆண்டுகள் வரை'), text: bi('Small and cool, it burns its fuel very slowly. The Universe is not yet old enough for any red dwarf to have died!', 'சிறியது, வெப்பம் குறைவு; எரிபொருளை மிக மெதுவாகப் பயன்படுத்துகிறது. எந்தச் செங்குறுமீனும் இறக்கும் அளவுக்குப் பிரபஞ்சத்துக்கு இன்னும் வயதாகவில்லை!') },
        { name: bi('White dwarf', 'வெண்குறுமீன்'), kind: 'white-dwarf', color: '#cfe0ff', time: bi('fades over trillions of years', 'பல லட்சம் கோடி ஆண்டுகளில் மங்கும்'), text: bi('Eventually it will shrink into a white dwarf: a hot, Earth-sized leftover core that slowly cools.', 'இறுதியில் வெண்குறுமீனாகச் சுருங்கும்: மெதுவாகக் குளிரும், பூமி அளவிலான வெப்ப மையம்.') },
      ],
    }
  if (mass < 8)
    return {
      label: bi('Sun-like star', 'சூரியன் போன்றது'), range: bi('0.5 to 8 × the Sun', 'சூரியனைப் போல் 0.5 முதல் 8 மடங்கு'),
      stages: [
        NEBULA, PROTOSTAR,
        { name: bi('Main sequence', 'முதன்மை வரிசை'), kind: 'star', color: '#ffd27a', size: 1.2, time: bi('~10 billion years for the Sun', 'சூரியனுக்குச் சுமார் 1,000 கோடி ஆண்டுகள்'), text: bi('A stable star fusing hydrogen into helium in its core. The Sun is here now, about halfway through.', 'மையத்தில் ஹைட்ரஜனை ஹீலியமாக இணைக்கும் நிலையான விண்மீன். சூரியன் இப்போது இங்கே, ஏறக்குறைய பாதி வயதில் உள்ளது.') },
        { name: bi('Red giant', 'செம்பெருமீன்'), kind: 'giant', color: '#ff6a3d', size: 2.6, time: bi('~1 billion years', 'சுமார் 100 கோடி ஆண்டுகள்'), text: bi('The core runs out of hydrogen. The star swells hundreds of times wider and cools to red. The Sun may swallow Mercury and Venus.', 'மையத்தில் ஹைட்ரஜன் தீர்கிறது. விண்மீன் நூற்றுக்கணக்கான மடங்கு பெருத்து, குளிர்ந்து சிவக்கிறது. சூரியன் புதனையும் வெள்ளியையும் விழுங்கலாம்.') },
        { name: bi('Planetary nebula', 'கோள் வடிவ நெபுலா'), kind: 'planetary-nebula', time: bi('~10,000 years', 'சுமார் 10,000 ஆண்டுகள்'), text: bi('The outer layers drift away into a glowing shell of gas. (Nothing to do with planets: early telescopes made them look like planets.)', 'வெளி அடுக்குகள் விலகி, ஒளிரும் வாயுக் கூடாகின்றன. (கோள்களுடன் தொடர்பில்லை: பழைய தொலைநோக்கிகளில் கோள் போலத் தெரிந்ததால் இந்தப் பெயர்.)') },
        { name: bi('White dwarf', 'வெண்குறுமீன்'), kind: 'white-dwarf', color: '#cfe0ff', time: bi('billions of years, slowly cooling', 'பல நூறு கோடி ஆண்டுகள், மெதுவாகக் குளிரும்'), text: bi('The exposed core: about the size of Earth but as heavy as the Sun. A teaspoon would weigh tonnes.', 'வெளிப்பட்ட மையம்: அளவு பூமி போல, எடை சூரியன் போல. ஒரு தேக்கரண்டியே பல டன் இருக்கும்.') },
      ],
    }
  const end: Stage =
    mass < 25
      ? { name: bi('Neutron star', 'நியூட்ரான் விண்மீன்'), kind: 'neutron-star', color: '#93c5fd', time: bi('billions of years', 'பல நூறு கோடி ஆண்டுகள்'), text: bi('The collapsed core: heavier than the Sun but only ~20 km across. Some spin hundreds of times a second and are seen as pulsars.', 'சுருங்கிய மையம்: சூரியனை விடக் கனம்; அகலம் சுமார் 20 கி.மீ மட்டுமே. சில வினாடிக்கு நூற்றுக்கணக்கான முறை சுழன்று பல்சார்களாகத் தெரிகின்றன.') }
      : { name: bi('Black hole', 'கருந்துளை'), kind: 'black-hole', time: bi('practically forever', 'ஏறக்குறைய என்றென்றும்'), text: bi('The core collapses so completely that not even light can escape its gravity.', 'மையம் முழுவதுமாகச் சுருங்குவதால், அதன் ஈர்ப்பிலிருந்து ஒளிகூடத் தப்ப முடியாது.') }
  return {
    label: mass < 25 ? bi('Massive star', 'பெருநிறை விண்மீன்') : bi('Very massive star', 'மிகப் பெருநிறை'), range: mass < 25 ? bi('8 to 25 × the Sun', 'சூரியனைப் போல் 8 முதல் 25 மடங்கு') : bi('more than 25 × the Sun', 'சூரியனைப் போல் 25 மடங்குக்கும் மேல்'),
    stages: [
      NEBULA, PROTOSTAR,
      { name: bi('Main sequence', 'முதன்மை வரிசை'), kind: 'star', color: '#9bb8ff', size: 1.6, time: bi('only a few million years', 'சில பத்து லட்சம் ஆண்டுகள் மட்டுமே'), text: bi('Big, hot and blue. It burns its fuel extremely fast.', 'பெரியது, வெப்பமானது, நீலம். எரிபொருளை மிக வேகமாகத் தீர்த்துவிடும்.') },
      { name: bi('Red supergiant', 'சிவப்பு மீப்பெருமீன்'), kind: 'giant', color: '#ff5a36', size: 3, time: bi('~1 million years', 'சுமார் 10 லட்சம் ஆண்டுகள்'), text: bi('It swells into one of the largest stars, like Betelgeuse. Its core fuses heavier and heavier elements, up to iron.', 'திருவாதிரை போன்ற மிகப்பெரிய விண்மீனாகப் பெருக்கிறது. மையம் மேலும் மேலும் கனமான தனிமங்களை, இரும்பு வரை, உருவாக்குகிறது.') },
      { name: bi('Supernova', 'மீயொளிர் வெடிப்பு'), kind: 'supernova', color: '#fff3b0', time: bi('seconds to explode, shines for months', 'வெடிக்கச் சில வினாடி; மாதக்கணக்கில் ஒளிரும்'), text: bi('Iron fusion gives no energy, so the core collapses and the star explodes, briefly outshining its whole galaxy. Elements like gold are made here.', 'இரும்பு இணைவு ஆற்றல் தராது; எனவே மையம் சரிந்து விண்மீன் வெடிக்கிறது; சிறிது காலம் முழுத் திரளையும் மிஞ்சி ஒளிரும். தங்கம் போன்ற தனிமங்கள் இங்கே உருவாகின்றன.') },
      end,
    ],
  }
}

/** Main-sequence lifetime in years, t ≈ 10¹⁰ × M^−2.5 */
const lifetime = (m: number) => 1e10 * Math.pow(m, -2.5)
const fmtYears = (y: number) =>
  bi(
    y >= 1e12 ? `${(y / 1e12).toFixed(1)} trillion years` : y >= 1e9 ? `${(y / 1e9).toFixed(1)} billion years` : `${(y / 1e6).toFixed(y < 1e7 ? 1 : 0)} million years`,
    `${taBig(y)} ஆண்டுகள்`,
  )

const toSlider = (m: number) => (Math.log(m / 0.1) / Math.log(400)) * 1000
const fromSlider = (v: number) => 0.1 * Math.pow(400, v / 1000)

const VIEW = [0, 0, 200, 200] as const

export function LifeCycleSlide() {
  const { lang, t } = useLang()
  const [mass, setMass] = useState(1)
  const [step, setStep] = useState(2)
  const path = pathFor(mass)
  const index = Math.min(step, path.stages.length - 1)
  const stage = path.stages[index]

  return (
    <DemoSlide
      fact="life-cycle"
      kicker="Stars · 2"
      title={t('The life of a star', 'விண்மீனின் வாழ்க்கை')}
      lead={<>{lang === 'ta' ? <>ஒவ்வொரு விண்மீனும் வாயு மேகத்தில் பிறக்கிறது. அது எப்படி வாழ்ந்து முடிகிறது என்பதைத் தீர்மானிப்பது ஒன்றே: அதன் <strong className="text-star">நிறை</strong>.</> : <>Every star is born in a cloud of gas. How it lives and dies depends on one thing: its <strong className="text-star">mass</strong>.</>}</>}
      visual={
        <div data-whole className="rounded-2xl border border-space-700 bg-space-950/60 p-4">
          <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
            <div className="aspect-square max-h-[38vh] w-full justify-self-center">
              {/* Stages are stepped through quickly: the new one appears at once, no waiting for the old to leave. */}
              <motion.div key={`${path.label[0]}-${stage.name[0]}`} className="h-full w-full" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.2, ease: EASE_OUT }}>
                <Stage3D viewBox={VIEW} maxVh={38} label={t(...stage.name)} items={stageItems(stage.kind, stage.color, stage.size)} className="h-full w-full">
                  {(flat) => flat && <StageArt kind={stage.kind} color={stage.color} size={stage.size} />}
                </Stage3D>
              </motion.div>
            </div>
            <div aria-live="polite">
              <div className="text-sm text-dim">{t(`Stage ${index + 1} of ${path.stages.length}`, `கட்டம் ${index + 1} / ${path.stages.length}`)}</div>
              <h2 className="mt-1 text-3xl font-bold">{t(...stage.name)}</h2>
              <p className="mt-3 text-lg leading-relaxed text-dim">{t(...stage.text)}</p>
              <p className="mt-3 text-sm text-dim">{t('Lasts:', 'காலம்:')} <span className="text-star">{t(...stage.time)}</span></p>
            </div>
          </div>
          <ol className="mt-4 flex flex-wrap items-center gap-1">
            {path.stages.map((s, i) => (
              <li key={s.name[0]} className="flex items-center gap-1">
                {i > 0 && <span className="text-space-600" aria-hidden="true">→</span>}
                <button
                  type="button"
                  onClick={() => setStep(i)}
                  aria-current={i === index ? 'step' : undefined}
                  className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-sm transition-[color,background-color,border-color,scale] duration-150 ease-snappy ${i === index ? 'border-star bg-space-700 text-star' : 'border-space-700 text-dim hover:text-star'}`}
                >
                  <span className="h-6 w-6"><StageArt kind={s.kind} color={s.color} size={s.size} /></span>
                  {t(...s.name)}
                </button>
              </li>
            ))}
          </ol>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <Slider label={t('Mass of the star', 'விண்மீனின் நிறை')} value={toSlider(mass)} min={0} max={1000} onChange={(v) => setMass(fromSlider(v))} display={`${mass < 1 ? mass.toFixed(2) : mass.toFixed(1)} × ${t('Sun', 'சூரியன்')}`} accent="var(--color-sun)" />
            <div className="grid grid-cols-4 gap-1.5">
              {[0.2, 1, 12, 40].map((m) => (
                <button key={m} type="button" onClick={() => setMass(m)} className={`rounded-lg border py-1.5 text-xs ${pathFor(m).label[0] === path.label[0] ? 'border-star text-star' : 'border-space-700 text-dim hover:text-star'}`}>
                  {t(...pathFor(m).label)}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setStep(Math.max(0, index - 1))} disabled={index === 0} className="flex-1 rounded-lg border border-space-600 py-1.5 text-sm text-dim enabled:hover:text-star disabled:opacity-30">{t('← Earlier', '← முந்தைய')}</button>
              <button type="button" onClick={() => setStep(Math.min(path.stages.length - 1, index + 1))} disabled={index === path.stages.length - 1} className="flex-1 rounded-lg border border-space-600 py-1.5 text-sm text-dim enabled:hover:text-star disabled:opacity-30">{t('Later →', 'அடுத்த →')}</button>
            </div>
          </Panel>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label={t('Type', 'வகை')} value={t(...path.label)} hint={t(...path.range)} />
            <Stat label={t('Ends as', 'முடிவு')} value={t(...path.stages[path.stages.length - 1].name)} />
          </Panel>
          <Advanced title={t('Heavier stars die younger', 'நிறை கூடினால் ஆயுள் குறையும்')}>
            <p>
              {lang === 'ta' ? <>நிறை கூடும்போது <Term id="nuclear-fusion">அணுக்கரு இணைவு</Term> மிக வேகமாகிறது; எனவே முதன்மை வரிசை ஆயுள் சுமார் t ≈ 10¹⁰ ஆண்டுகள் × (M/M☉)<sup>−2.5</sup>.</> : <><Term id="nuclear-fusion" /> rate climbs steeply with mass, so main-sequence lifetime is roughly t ≈ 10¹⁰ years × (M/M☉)<sup>−2.5</sup>.</>}
            </p>
            <p className="mt-2 font-mono text-star">
              M = {mass < 1 ? mass.toFixed(2) : mass.toFixed(1)} M☉ → t ≈ {t(...fmtYears(lifetime(mass)))}
            </p>
            <p className="mt-2">{t('The dividing lines (8 and ~25 solar masses) are approximate and still researched.', 'பிரிக்கும் எல்லைகள் (8, சுமார் 25 சூரிய நிறை) தோராயமானவை; இன்னும் ஆய்வில் உள்ளன.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
