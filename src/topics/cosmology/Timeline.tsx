import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import type { Bi } from '../tamil/lib'
import { useState } from 'react'
import { PlayButton, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { More } from '../../components/More'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import { sci, taBig } from '../../lib/format'
import { kelvinToCss } from '../stars/physics'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const YEAR = 3.156e7
const AGE = 13.8e9 * YEAR
const LOG_MIN = -36
const LOG_MAX = Math.log10(AGE)

type Epoch = { t: number; name: Bi; temp: number; text: Bi }

const EPOCHS: Epoch[] = [
  { t: 1e-36, name: bi('Inflation', 'அதிவேக விரிவு'), temp: 1e27, text: bi('In a tiny fraction of a second, space swells by an enormous factor, smoothing everything out.', 'ஒரு வினாடியின் மிகச் சிறு பங்கில் விண்வெளி மிகப்பெரிய அளவுக்கு விரிந்து, எல்லாவற்றையும் சீராக்குகிறது.') },
  { t: 1e-6, name: bi('First particles', 'முதல் துகள்கள்'), temp: 1e13, text: bi('Quarks clump together into protons and neutrons in a hot, dense soup.', 'வெப்பமான, அடர்ந்த குழம்பில் குவார்க்குகள் சேர்ந்து புரோட்டான்களும் நியூட்ரான்களும் ஆகின்றன.') },
  { t: 180, name: bi('First nuclei', 'முதல் அணுக்கருக்கள்'), temp: 1e9, text: bi('In the first few minutes, protons and neutrons fuse into the nuclei of hydrogen and helium.', 'முதல் சில நிமிடங்களில் புரோட்டான்களும் நியூட்ரான்களும் இணைந்து ஹைட்ரஜன், ஹீலியம் அணுக்கருக்கள் ஆகின்றன.') },
  { t: 380_000 * YEAR, name: bi('First atoms: light breaks free', 'முதல் அணுக்கள்: ஒளி விடுபடுகிறது'), temp: 3000, text: bi('Cool enough for electrons to join nuclei. Light can travel freely for the first time; we still see it today as the cosmic microwave background.', 'எலக்ட்ரான்கள் அணுக்கருக்களுடன் சேரும் அளவுக்குக் குளிர்கிறது. முதன்முறையாக ஒளி தடையின்றிப் பயணிக்கிறது; இன்றும் அதை அண்டப் பின்னணி நுண்ணலைக் கதிர்வீச்சாகக் காண்கிறோம்.') },
  { t: 100e6 * YEAR, name: bi('Dark ages end: first stars', 'இருண்ட காலம் முடிவு: முதல் விண்மீன்கள்'), temp: 60, text: bi('Gravity pulls gas into the first giant stars, which light up the Universe.', 'ஈர்ப்பு வாயுவைச் சேர்த்து முதல் மாபெரும் விண்மீன்களை உருவாக்குகிறது; அவை பிரபஞ்சத்தை ஒளிரச் செய்கின்றன.') },
  { t: 400e6 * YEAR, name: bi('First galaxies', 'முதல் விண்மீன் திரள்கள்'), temp: 30, text: bi('Stars gather into small galaxies that merge and grow. JWST sees galaxies from this time.', 'விண்மீன்கள் சிறிய திரள்களாகச் சேர்ந்து, இணைந்து வளர்கின்றன. இக்காலத் திரள்களை ஜேம்ஸ் வெப் காண்கிறது.') },
  { t: 9.2e9 * YEAR, name: bi('Sun and Earth form', 'சூரியனும் பூமியும் உருவாதல்'), temp: 4, text: bi('From the gas and dust of earlier stars, our Solar System forms, 4.6 billion years ago.', 'முந்தைய விண்மீன்களின் வாயுவிலும் தூசியிலும் இருந்து, 460 கோடி ஆண்டுகளுக்கு முன் நம் சூரியக் குடும்பம் உருவாகிறது.') },
  { t: AGE, name: bi('Today', 'இன்று'), temp: 2.7, text: bi('The Universe is 13.8 billion years old, cold (2.7 K) and still expanding, faster and faster.', 'பிரபஞ்சத்தின் வயது 1,380 கோடி ஆண்டுகள்; குளிர்ந்துள்ளது (2.7 K); இன்னும் வேகமாக விரிந்துகொண்டே இருக்கிறது.') },
]

const CALENDAR: { ago: number; name: Bi }[] = [
  { ago: 13.8e9, name: bi('Big Bang', 'பெருவெடிப்பு') },
  { ago: 13.4e9, name: bi('First galaxies', 'முதல் விண்மீன் திரள்கள்') },
  { ago: 4.6e9, name: bi('Sun and Earth form', 'சூரியனும் பூமியும் உருவாதல்') },
  { ago: 3.8e9, name: bi('First life on Earth', 'பூமியில் முதல் உயிர்') },
  { ago: 66e6, name: bi('Dinosaurs die out', 'டைனோசர்கள் அழிவு') },
  { ago: 300_000, name: bi('Modern humans appear', 'நவீன மனிதர் தோற்றம்') },
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const MONTHS_TA = ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்']
const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

/** Map a time since the Big Bang (seconds) onto a single calendar year. */
function calendarDate(t: number) {
  const day = (t / AGE) * 365
  let d = Math.floor(day)
  let m = 0
  while (m < 11 && d >= MONTH_DAYS[m]) d -= MONTH_DAYS[m++]
  const minutes = (day % 1) * 24 * 60
  const time = day > 364 ? `, ${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(Math.floor(minutes % 60)).padStart(2, '0')}` : ''
  const date = `${Math.min(d + 1, MONTH_DAYS[m])}${time}`
  return bi(`${MONTHS[m]} ${date}`, `${MONTHS_TA[m]} ${date}`)
}

function fmtTime(t: number) {
  if (t < 1e-3) return bi(`${sci(t)} seconds`, `${sci(t)} வினாடி`)
  if (t < 60) return bi(`${t.toPrecision(2)} seconds`, `${t.toPrecision(2)} வினாடி`)
  if (t < 3600) return bi(`${Math.round(t / 60)} minutes`, `${Math.round(t / 60)} நிமிடம்`)
  if (t < YEAR) return bi(`${Math.round(t / 86400)} days`, `${Math.round(t / 86400)} நாட்கள்`)
  const y = t / YEAR
  if (y < 1e6) return bi(`${Math.round(y).toLocaleString()} years`, `${taBig(y)} ஆண்டுகள்`)
  if (y < 1e9) return bi(`${Math.round(y / 1e6)} million years`, `${taBig(y)} ஆண்டுகள்`)
  return bi(`${(y / 1e9).toFixed(1)} billion years`, `${taBig(y)} ஆண்டுகள்`)
}

const xOf = (logT: number) => ((logT - LOG_MIN) / (LOG_MAX - LOG_MIN)) * 640

/** Angle, distance from the centre (0 to 1) and whether it is a bright one. */
const STAR_SPOTS = Array.from({ length: 40 }, (_, i) => [i * 2.4, (((i * 37) % 100) / 100) * 0.8, i % 7 === 0] as const)

const VIEW = [0, 0, 640, 340] as const

export function TimelineSlide() {
  const { lang, t } = useLang()
  const [logT, setLogT] = useState(Math.log10(380_000 * YEAR))
  const [playing, setPlaying] = useState(false)
  usePlayLoop(playing, (dt) => setLogT((l) => (l >= LOG_MAX ? LOG_MIN : Math.min(LOG_MAX, l + dt * 4))))

  const sec = 10 ** logT
  const epoch = [...EPOCHS].reverse().find((e) => e.t <= sec * 1.0001) ?? EPOCHS[0]
  const next = EPOCHS[EPOCHS.indexOf(epoch) + 1]
  // Temperature roughly interpolated (log-log) between epochs
  const temp = next ? 10 ** (Math.log10(epoch.temp) + ((logT - Math.log10(epoch.t)) / (Math.log10(next.t) - Math.log10(epoch.t))) * (Math.log10(next.temp) - Math.log10(epoch.temp))) : epoch.temp
  const glow = temp > 3000 ? kelvinToCss(Math.min(temp, 40000)) : `rgba(${Math.round(60 + Math.log10(temp) * 50)},${Math.round(40 + Math.log10(temp) * 30)},90,1)`
  const hasStars = sec >= EPOCHS[4].t
  const size = 30 + ((logT - LOG_MIN) / (LOG_MAX - LOG_MIN)) * 110

  const items: Item[] = [
    { k: 'sun', x: 320, y: 130, r: size * 0.88, color: glow, detail: 2 },
    ...(hasStars ? [{ k: 'stars', z: size, color: '#ffffff', pts: STAR_SPOTS.map(([a, r, big]) => [320 + r * size * Math.cos(a), 130 + r * size * Math.sin(a), big ? 4 : 2.2] as const) } as const] : []),
  ]

  return (
    <DemoSlide
      fact="timeline"
      kicker="Cosmology · 1"
      title={t('The story of the Universe', 'பிரபஞ்சத்தின் கதை')}
      lead={<>{lang === 'ta' ? <>1,380 கோடி ஆண்டுகளுக்கு முன் <Term id="big-bang">பெருவெடிப்பில்</Term> எல்லாம் தொடங்கியது: அது விண்வெளியில் நடந்த வெடிப்பு அல்ல; வெப்பமான, அடர்ந்த நிலையிலிருந்து விண்வெளியே விரியத் தொடங்கியது. காலத்தை நகர்த்தி என்ன நடந்தது என்று பாருங்கள்.</> : <>Everything began with the <Term id="big-bang">Big Bang</Term> 13.8 billion years ago: not an explosion in space, but space itself starting to expand from a hot, dense state. Drag along time to see what happened.</>}</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-[#03040b] p-4">
          <Stage3D
            viewBox={VIEW}
            className="w-full"
            label={t(`${epoch.name[0]}: ${fmtTime(sec)[0]} after the Big Bang`, `${epoch.name[1]}: பெருவெடிப்புக்குப் பின் ${fmtTime(sec)[1]}`)}
            items={items}
            under={
              <>
                <defs>
                  <radialGradient id="tl-u">
                    <stop offset="60%" stopColor={glow} stopOpacity={0.5} />
                    <stop offset="100%" stopColor={glow} stopOpacity={0} />
                  </radialGradient>
                </defs>
                <circle cx={320} cy={130} r={size * 1.25} fill="url(#tl-u)" />
              </>
            }
          >
            {(flat) => (<>
            {flat && <circle cx={320} cy={130} r={size * 0.88} fill={glow} />}
            {/* Timeline */}
            <line x1={0} y1={290} x2={640} y2={290} stroke="var(--color-space-600)" strokeWidth={2} />
            {EPOCHS.map((e) => {
              const x = xOf(Math.log10(e.t))
              const active = e === epoch
              return (
                <g key={e.name[0]} className="cursor-pointer" onClick={() => { setPlaying(false); setLogT(Math.log10(e.t)) }}>
                  <circle cx={x} cy={290} r={active ? 8 : 5} fill={active ? '#fbbf24' : 'var(--color-dim)'} />
                  <circle cx={x} cy={290} r={14} fill="transparent" />
                </g>
              )
            })}
            <line x1={xOf(logT)} y1={270} x2={xOf(logT)} y2={305} stroke="#fff" strokeWidth={2} />
            <text x={0} y={328} fill="var(--color-dim)" fontSize={19}>{t('Big Bang', 'பெருவெடிப்பு')}</text>
            <text x={640} y={328} fill="var(--color-dim)" fontSize={19} textAnchor="end">{t('today', 'இன்று')}</text>
            </>)}
          </Stage3D>
          <p className="text-center text-sm text-dim">{t('Time is stretched: each step along the line is 10× longer than the one before. Click a dot to jump.', 'காலம் நீட்டப்பட்டுள்ளது: கோட்டில் ஒவ்வொரு படியும் முந்தையதை விட 10 மடங்கு நீளம். புள்ளியைக் கிளிக் செய்யுங்கள்.')}</p>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-3">
            <div className="flex items-center justify-between">
              <Stat label={t('Time since the Big Bang', 'பெருவெடிப்புக்குப் பின்')} value={t(...fmtTime(sec))} />
              <PlayButton playing={playing} onToggle={() => setPlaying((p) => !p)} />
            </div>
            <Slider label={t('Time', 'காலம்')} value={logT} min={LOG_MIN} max={LOG_MAX} step={0.05} onChange={(v) => { setPlaying(false); setLogT(v) }} display={t(...fmtTime(sec))} accent="#fbbf24" />
          </Panel>
          <Callout color="#fbbf24">{t(...epoch.name)}</Callout>
          <Panel>
            <p className="text-dim">{t(...epoch.text)}</p>
            <p className="mt-2 text-sm text-dim">{t('Temperature', 'வெப்பநிலை')} ≈ <span className="text-star">{sci(temp)} K</span></p>
          </Panel>
          <BasicOnly>
            <More title={t('If the whole story were one year…', 'முழுக் கதையும் ஓர் ஆண்டாக இருந்தால்…')}>
              <ul className="grid gap-x-12 gap-y-3 text-dim sm:grid-cols-2">
                {CALENDAR.map((c) => (
                  <li key={c.name[0]} className="flex justify-between gap-3"><span>{t(...c.name)}</span><span className="text-star tabular-nums">{t(...calendarDate(AGE - c.ago * YEAR))}</span></li>
                ))}
              </ul>
              <p className="mt-6 text-dim">{t('All of recorded human history fits in the last ~11 seconds of Dec 31.', 'எழுதப்பட்ட மனித வரலாறு முழுவதும் டிசம்பர் 31-இன் கடைசி ~11 வினாடிகளில் அடங்கும்.')}</p>
            </More>
          </BasicOnly>
          <Advanced title={t('How do we know?', 'நமக்கு எப்படித் தெரியும்?')}>
            <p>{t("Three big clues: galaxies are all moving apart (Hubble's law), the cosmic microwave background glows at 2.7 K everywhere, and the amounts of hydrogen and helium (~75% : 25% by mass) match Big Bang predictions.", 'மூன்று முக்கியச் சான்றுகள்: திரள்கள் அனைத்தும் விலகுகின்றன (ஹபிள் விதி); அண்டப் பின்னணி நுண்ணலைக் கதிர்வீச்சு எங்கும் 2.7 K-இல் ஒளிர்கிறது; ஹைட்ரஜன், ஹீலியம் அளவுகள் (நிறையில் ~75% : 25%) பெருவெடிப்புக் கணிப்புடன் பொருந்துகின்றன.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
