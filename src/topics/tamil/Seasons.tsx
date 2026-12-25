import { useState } from 'react'
import { Callout, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import type { Item } from '../../components/lowpoly/items'
import { InkStage } from '../../components/ink/InkStage'
import { useLang } from '../../hooks/useLang'
import { RAD, type Bi } from './lib'
import { TamilSlide } from './TamilSlide'

type Land = { name: Bi; place: Bi; color: string; seasons: number[]; hours: number[]; mood: Bi }

/** Six seasons of two Tamil months each, from Chittirai. */
const SEASONS: { name: Bi; en: Bi; months: Bi }[] = [
  { name: ['Ilavenil', 'இளவேனில்'], en: ['early summer', ''], months: ['Chittirai, Vaikasi', 'சித்திரை, வைகாசி'] },
  { name: ['Mudhuvenil', 'முதுவேனில்'], en: ['high summer', ''], months: ['Aani, Aadi', 'ஆனி, ஆடி'] },
  { name: ['Kaar', 'கார்'], en: ['rains', ''], months: ['Avani, Purattasi', 'ஆவணி, புரட்டாசி'] },
  { name: ['Koothir', 'கூதிர்'], en: ['cold winds', ''], months: ['Aippasi, Karthigai', 'ஐப்பசி, கார்த்திகை'] },
  { name: ['Munpani', 'முன்பனி'], en: ['evening dew', ''], months: ['Margazhi, Thai', 'மார்கழி, தை'] },
  { name: ['Pinpani', 'பின்பனி'], en: ['morning dew', ''], months: ['Maasi, Panguni', 'மாசி, பங்குனி'] },
]

/** Six parts of the day, four hours each, from sunrise. */
const HOURS: Bi[] = [
  ['Morning', 'காலை'],
  ['Midday', 'நண்பகல்'],
  ['Sunset', 'எற்பாடு'],
  ['Evening', 'மாலை'],
  ['Midnight', 'யாமம்'],
  ['Pre-dawn', 'வைகறை'],
]

const ALL = [0, 1, 2, 3, 4, 5]
const LANDS: Land[] = [
  { name: ['Kurinji', 'குறிஞ்சி'], place: ['mountains', 'மலையும் மலை சார்ந்த இடமும்'], color: '#a690e5', seasons: [3, 4], hours: [4], mood: ['Lovers meet in secret on cold midnights.', 'குளிர்ந்த நள்ளிரவில் காதலர் சந்திப்பு.'] },
  { name: ['Mullai', 'முல்லை'], place: ['forests', 'காடும் காடு சார்ந்த இடமும்'], color: '#56c291', seasons: [2], hours: [3], mood: ['Waiting patiently through the rains for him to come home.', 'மழைக்காலத்தில் அவன் திரும்பி வரப் பொறுமையாகக் காத்திருத்தல்.'] },
  { name: ['Marutham', 'மருதம்'], place: ['farmland', 'வயலும் வயல் சார்ந்த இடமும்'], color: '#dfc077', seasons: ALL, hours: [5, 0], mood: ['Quarrels as the sky grows light.', 'விடியும் வேளையில் ஊடல்.'] },
  { name: ['Neithal', 'நெய்தல்'], place: ['seashore', 'கடலும் கடல் சார்ந்த இடமும்'], color: '#7db7e1', seasons: ALL, hours: [2], mood: ['Longing as the Sun sinks and the boats are still out.', 'சூரியன் சாயும் வேளை, படகுகள் திரும்பாத ஏக்கம்.'] },
  { name: ['Paalai', 'பாலை'], place: ['dry land', 'வறண்ட நிலம்'], color: '#dd8e6f', seasons: [0, 1, 5], hours: [1], mood: ['Parting, under a fierce noon Sun.', 'கொளுத்தும் நண்பகல் வெயிலில் பிரிவு.'] },
]

/** A ring slice between two radii; angles run clockwise from the top. */
function slice(i: number, r0: number, r1: number) {
  const a = (i * 60 + 1) * RAD
  const b = ((i + 1) * 60 - 1) * RAD
  const p = (r: number, g: number) => `${(Math.sin(g) * r).toFixed(1)} ${(-Math.cos(g) * r).toFixed(1)}`
  return `M${p(r0, a)}L${p(r1, a)}A${r1} ${r1} 0 0 1 ${p(r1, b)}L${p(r0, b)}A${r0} ${r0} 0 0 0 ${p(r0, a)}Z`
}
const at = (i: number, r: number) => ({ x: Math.sin((i * 60 + 30) * RAD) * r, y: -Math.cos((i * 60 + 30) * RAD) * r })

const VIEW = [-209, -209, 418, 418] as const

export function SeasonsSlide() {
  const { t } = useLang()
  const [idx, setIdx] = useState(1)
  const land = LANDS[idx]

  const items: Item[] = [
    ...SEASONS.map((_, i): Item => ({ k: 'wedge', r0: 112, r1: 204, a0: i * 60 + 1, a1: i * 60 + 59, color: land.seasons.includes(i) ? land.color : '#1d2350', raised: land.seasons.includes(i) })),
    ...HOURS.map((_, i): Item => ({ k: 'wedge', r0: 28, r1: 107, a0: i * 60 + 1.5, a1: i * 60 + 58.5, color: land.hours.includes(i) ? land.color : '#151a3c', raised: land.hours.includes(i) })),
    { k: 'sun', x: 0, y: 0, r: 19 },
  ]

  return (
    <TamilSlide
      title={t('Every landscape has its hour', 'ஒவ்வொரு நிலத்துக்கும் ஒரு பொழுது')}
      lead={t('Tolkappiyam, the oldest Tamil grammar we have, divides the year into six seasons and the day into its own set of hours, then gives each landscape its time. Pick one.', 'நமக்குக் கிடைத்த மிகப் பழைய தமிழ் இலக்கணமான தொல்காப்பியம், ஆண்டை ஆறு பெரும்பொழுதுகளாகவும் நாளைச் சிறுபொழுதுகளாகவும் பிரித்து, ஒவ்வொரு நிலத்துக்கும் உரிய பொழுதைக் கூறுகிறது. ஒன்றைத் தேர்ந்தெடுங்கள்.')}
      visual={
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-space-700 bg-[#03040b] p-4 sm:flex-row">
          <InkStage viewBox={VIEW} label={t('Two rings: six seasons outside, six parts of the day inside', 'இரண்டு வளையங்கள்: வெளியே ஆறு பெரும்பொழுது, உள்ளே ஆறு சிறுபொழுது')} items={items} className="w-full min-w-0 sm:w-[74%]">
            {(flat) => (<>
            {SEASONS.map((s, i) => {
              const on = land.seasons.includes(i)
              const p = at(i, 160)
              return (
                <g key={s.name[0]}>
                  {flat && <path d={slice(i, 112, 206)} fill={on ? land.color : '#10142c'} stroke="#353a5a" />}
                  <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize={t('16.5', '16')} fontWeight={700} fill={on ? '#05060f' : 'var(--color-star)'}>{t(...s.name)}</text>
                  {t(...s.en) && <text x={p.x} y={p.y + 22} textAnchor="middle" fontSize={15.5} fill={on ? '#05060f' : 'var(--color-dim)'}>{t(...s.en)}</text>}
                </g>
              )
            })}
            {HOURS.map((h, i) => {
              const on = land.hours.includes(i)
              const p = at(i, 73)
              return (
                <g key={h[0]}>
                  {flat && <path d={slice(i, 28, 107)} fill={on ? land.color : '#0b0d1f'} stroke="#353a5a" />}
                  <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize={15.5} fontWeight={on ? 700 : 400} fill={on ? '#05060f' : 'var(--color-star)'}>{t(...h)}</text>
                </g>
              )
            })}
            </>)}
          </InkStage>
          <div className="flex flex-wrap justify-center gap-2 sm:flex-1 sm:flex-col">
            {LANDS.map((l, i) => (
              <button
                key={l.name[0]}
                type="button"
                aria-pressed={i === idx}
                onClick={() => setIdx(i)}
                className={`rounded-full border px-4 py-1.5 text-base font-medium ${i === idx ? 'text-[#05060f]' : 'text-star hover:bg-space-800'}`}
                style={{ borderColor: l.color, background: i === idx ? l.color : undefined }}
              >
                {t(...l.name)}
              </button>
            ))}
            <p className="mt-2 w-full text-center text-base leading-snug text-dim">{t('Outer ring: seasons. Inner ring: hours.', 'வெளி வளையம்: பெரும்பொழுது. உள் வளையம்: சிறுபொழுது.')}</p>
          </div>
        </div>
      }
      notesBeside
      panel={
        <>
          <Callout color={land.color}>{t(...land.name)}: {t(...land.place)}</Callout>
          <Panel>
            <p className="text-lg">{t(...land.mood)}</p>
          </Panel>
          <Panel className="space-y-3">
            <Stat label={t('Season', 'பெரும்பொழுது')} value={land.seasons.length === 6 ? t('All six', 'ஆறும்') : land.seasons.map((i) => t(...SEASONS[i].name)).join(', ')} hint={land.seasons.length === 6 ? undefined : land.seasons.map((i) => t(...SEASONS[i].months)).join(' · ')} />
            <Stat label={t('Hour', 'சிறுபொழுது')} value={land.hours.map((i) => t(...HOURS[i])).join(', ')} />
          </Panel>
          <BasicOnly>
            <Panel><p className="text-dim">{t('Which of these five landscapes is Thanjavur? Look out of the window.', 'இந்த ஐந்து நிலங்களில் தஞ்சாவூர் எது? சன்னல் வழியே பாருங்கள்.')}</p></Panel>
          </BasicOnly>
          <Advanced title={t('Poetry and calendar', 'கவிதையும் நாட்காட்டியும்')}>
            <p>{t('The months for each season come from the later commentators, not from the verses themselves. The date of Tolkappiyam is debated too. Notice that the scheme follows the monsoon, not the four seasons of European books.', 'ஒவ்வொரு பருவத்துக்குமான மாதங்களை நூற்பாக்கள் அல்ல, பிற்கால உரையாசிரியர்களே தருகின்றனர். தொல்காப்பியத்தின் காலமும் விவாதத்துக்குரியது. இந்தப் பகுப்பு ஐரோப்பிய நூல்களின் நான்கு பருவங்களை அல்ல, பருவமழையைப் பின்பற்றுகிறது என்பதைக் கவனியுங்கள்.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
