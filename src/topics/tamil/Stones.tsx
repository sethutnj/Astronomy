import { useState } from 'react'
import { Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'
import { useLang } from '../../hooks/useLang'
import { dayLabel, declination, RAD } from './lib'

const LAT = 10.8 // Thanjavur
const HORIZON = 250
/** Compass direction of sunrise: 90° is due east, smaller is towards the north. */
const sunriseAzimuth = (day: number) => Math.acos(Math.sin(declination(day) * RAD) / Math.cos(LAT * RAD)) / RAD
const xOf = (az: number) => 320 + (az - 90) * 9.2

const JUNE = sunriseAzimuth(172)
const DEC = sunriseAzimuth(355)

function Stone({ x, h, lit }: { x: number; h: number; lit: boolean }) {
  return <path d={`M${x - 13} ${HORIZON + 34}L${x - 9} ${HORIZON - h}Q${x} ${HORIZON - h - 10} ${x + 8} ${HORIZON - h + 3}L${x + 13} ${HORIZON + 34}Z`} fill={lit ? '#7a5a34' : '#2a2f4d'} stroke={lit ? 'var(--color-sun)' : '#4a5284'} strokeWidth={2} />
}

const VIEW = [0, 70, 640, 252] as const

export function StonesSlide() {
  const { lang, t } = useLang()
  const [day, setDay] = useState(20)
  const az = sunriseAzimuth(day)
  const x = xOf(az)
  const spots = [
    { az: JUNE, label: t('June solstice', 'ஜூன் திருப்பம்'), day: 172 },
    { az: 90, label: t('Equinox', 'சம இரவு நாள்'), day: 79 },
    { az: DEC, label: t('December solstice', 'டிசம்பர் திருப்பம்'), day: 355 },
  ]
  const hit = spots.find((s) => Math.abs(s.az - az) < 1.2)

  const items: Item[] = [
    { k: 'sun', x, y: HORIZON - 12, r: 27, z: -260 },
    { k: 'ground', y: 286, horizon: HORIZON, colors: ['#2b3060', '#1a1d3e'] },
    ...spots.flatMap((s): Item[] => [
      { k: 'stone', x: xOf(s.az) - 40, y: 286, h: 92, lit: hit === s },
      { k: 'stone', x: xOf(s.az) + 40, y: 286, h: 80, lit: hit === s },
    ]),
  ]

  return (
    <DemoSlide
      title={t('Stones that watch the Sun', 'சூரியனைப் பார்க்கும் கற்கள்')}
      lead={t('The Sun does not rise at the same place every day. Mark its furthest points with stones and you have a calendar that never needs winding.', 'சூரியன் தினமும் ஒரே இடத்தில் உதிப்பதில்லை. அது செல்லும் கடைசி இடங்களைக் கற்களால் குறித்துவிட்டால், எப்போதும் நிற்காத ஒரு நாட்காட்டி கிடைக்கும்.')}
      visual={
        <div className="space-y-4 rounded-2xl border border-space-700 bg-[#03040b] p-4">
          <Stage3D viewBox={VIEW} label={t('View of the eastern horizon at sunrise, with standing stones marking the solstices and equinox', 'சூரிய உதயத்தில் கிழக்குத் தொடுவானம்; திருப்ப நாட்களையும் சம இரவு நாளையும் குறிக்கும் நெடுங்கற்கள்')} items={items} lift={180} sky="linear-gradient(#0d1433, #5a3550 50%, #e08548 72%)" className="w-full rounded-xl">
            {(flat) => (<>
            {flat && <circle cx={x} cy={HORIZON - 14} r={24} fill="#ffd27a" />}
            {flat && <rect y={HORIZON} width="640" height="80" fill="#1a1d3e" />}
            {spots.map((s) => {
              const sx = xOf(s.az)
              const lit = hit === s
              return (
                <g key={s.day}>
                  {flat && <Stone x={sx - 40} h={78} lit={lit} />}
                  {flat && <Stone x={sx + 40} h={68} lit={lit} />}
                  <text x={sx} y={309} textAnchor="middle" fontSize={19} fontWeight={lit ? 700 : 400} fill={lit ? 'var(--color-sun)' : 'var(--color-star)'}>{s.label}</text>
                </g>
              )
            })}
            <text x={16} y={98} fontSize={20} fill="var(--color-star)">{t('← North', '← வடக்கு')}</text>
            <text x={320} y={98} fontSize={20} fill="var(--color-star)" textAnchor="middle">{t('East', 'கிழக்கு')}</text>
            <text x={624} y={98} fontSize={20} fill="var(--color-star)" textAnchor="end">{t('South →', 'தெற்கு →')}</text>
            </>)}
          </Stage3D>
          <Slider label={t('Day of the year', 'ஆண்டின் நாள்')} value={day} min={1} max={365} onChange={setDay} display={dayLabel(day, lang)} accent="var(--color-sun)" />
        </div>
      }
      notesBeside
      panel={
        <>
          <Callout>{hit ? t(`The stones frame the sunrise: ${hit.label}`, `கற்களுக்கு நடுவே உதயம்: ${hit.label}`) : t('Sunrise falls between the markers', 'உதயம் குறிகளுக்கு இடையில் உள்ளது')}</Callout>
          <Panel>
            <Stat
              label={t('Sunrise direction, Thanjavur', 'உதயத் திசை, தஞ்சாவூர்')}
              value={Math.abs(az - 90) < 0.5 ? t('Due east', 'நேர் கிழக்கு') : t(`${Math.abs(az - 90).toFixed(0)}° ${az < 90 ? 'north' : 'south'} of east`, `கிழக்கிலிருந்து ${Math.abs(az - 90).toFixed(0)}° ${az < 90 ? 'வடக்கே' : 'தெற்கே'}`)}
            />
            <div className="mt-3 flex flex-wrap gap-2">
              {spots.map((s) => (
                <button key={s.day} type="button" onClick={() => setDay(s.day)} className="rounded-full border border-space-600 px-3 py-1.5 text-sm text-dim hover:text-star">{s.label}</button>
              ))}
            </div>
          </Panel>
          <Panel>
            <p>{t('Real stones like these stand at Byse and Nilaskal in Karnataka. In 2023 a study team reported a similar layout near Kalaiyarkovil, Sivaganga district; it still needs a full archaeological study. The stones drawn here are a model for Thanjavur.', 'இத்தகைய உண்மையான கற்கள் கர்நாடகத்தின் பைசே, நிலஸ்கல் ஆகிய இடங்களில் உள்ளன. சிவகங்கை மாவட்டம், காளையார்கோவில் அருகே இதுபோன்ற அமைப்பு இருப்பதாக 2023-இல் ஓர் ஆய்வுக் குழு தெரிவித்தது; முறையான தொல்லியல் ஆய்வு இன்னும் தேவை. இங்கே வரைந்திருப்பது தஞ்சாவூருக்கான மாதிரி.')}</p>
          </Panel>
          <BasicOnly>
            <Panel><p className="text-dim">{t('Try it at home: from one fixed spot, note where the Sun rises on the first day of each month. Never look straight at the Sun.', 'வீட்டில் முயலுங்கள்: ஒரே இடத்தில் நின்று, ஒவ்வொரு மாதமும் முதல் நாள் சூரியன் எங்கே உதிக்கிறது என்று குறியுங்கள். சூரியனை நேரடியாகப் பார்க்காதீர்கள்.')}</p></Panel>
          </BasicOnly>
          <Advanced title={t('The geometry', 'வடிவியல்')}>
            <p>{t('For a flat horizon, cos A = sin δ ÷ cos φ, where A is the direction from north, δ the Sun’s declination and φ your latitude. At 10.8° N the sunrise swings about 24° either side of east.', 'சமதளத் தொடுவானத்துக்கு cos A = sin δ ÷ cos φ. A என்பது வடக்கிலிருந்து திசை, δ சூரியனின் நடுவரை விலக்கம், φ உங்கள் அகலாங்கு. 10.8° வடக்கில் உதயம் கிழக்கின் இருபுறமும் சுமார் 24° நகர்கிறது.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
