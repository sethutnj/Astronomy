import { useState } from 'react'
import { Segmented, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'
import { useLang } from '../../hooks/useLang'
import { dayLabel, declination, RAD, type Bi } from './lib'

type Place = 'thiruvarur' | 'chennai' | 'kanyakumari'
const PLACES: Record<Place, { name: Bi; lat: number }> = {
  thiruvarur: { name: ['Thiruvarur', 'திருவாரூர்'], lat: 10.8 },
  chennai: { name: ['Chennai', 'சென்னை'], lat: 13.1 },
  kanyakumari: { name: ['Kanniyakumari', 'கன்னியாகுமரி'], lat: 8.1 },
}
const STICK = 720
const EQUINOX = 79 // 20 March

/** The two days a year when the noon Sun is straight overhead. */
function zeroDays(lat: number) {
  const closest = (from: number, to: number) => {
    let best = from
    for (let d = from; d <= to; d++) if (Math.abs(declination(d) - lat) < Math.abs(declination(best) - lat)) best = d
    return best
  }
  return [closest(80, 171), closest(173, 265)]
}

/** Degrees from overhead, for the dots along the Sun's noon range. */
const SUN_PATH = Array.from({ length: 23 }, (_, i) => -24 + i * 3)

const VIEW = [0, 4, 640, 286] as const

export function ShadowSlide() {
  const { lang, t } = useLang()
  const [place, setPlace] = useState<Place>('thiruvarur')
  const [day, setDay] = useState(EQUINOX)
  const { lat, name } = PLACES[place]
  const zenith = lat - declination(day) // positive: the Sun is south of overhead, shadow points north
  const length = STICK * Math.tan(Math.abs(zenith) * RAD)
  const zero = length < 4
  const zeros = zeroDays(lat)

  const k = 0.2 // drawing scale: the 720-unit stick is 144 px tall
  const base = 320
  const tip = base - Math.sign(zenith) * length * k // north is on the left
  const sun = { x: base + Math.sin(zenith * RAD) * 205, y: 235 - Math.cos(zenith * RAD) * 205 }

  const items: Item[] = [
    { k: 'ground', y: 235, horizon: 200, colors: ['#8a5f3c', '#6e4a2e'] },
    { k: 'shadow', x1: base, x2: tip, y: 235 },
    { k: 'rod', from: [base, 236], to: [base, 235 - STICK * k], r: 6, color: '#e0ab69' },
    { k: 'stars', z: -30, color: '#a9c2ff', pts: SUN_PATH.map((a) => [base + Math.sin(a * RAD) * 205, 235 - Math.cos(a * RAD) * 205, 2] as const) },
    { k: 'sun', x: sun.x, y: sun.y, r: 25 },
  ]

  return (
    <DemoSlide
      title={t('A stick, a shadow and where you stand', 'ஒரு குச்சி, ஒரு நிழல், நீங்கள் நிற்கும் இடம்')}
      lead={t('In the 1760s, Tamil calculators at Thiruvarur told Le Gentil their number: a stick 720 units tall throws a noon shadow 144 long on the equinox. That one shadow fixes a town’s latitude.', '1760களில் திருவாரூர்க் கணிதர்கள் லெ ஜாந்தீயிடம் தங்கள் எண்ணைக் கூறினர்: 720 அளவு உயரக் குச்சியின் நண்பகல் நிழல், சம இரவு நாளில் 144. அந்த ஒரு நிழல் ஊரின் அகலாங்கைச் சொல்லிவிடும்.')}
      visual={
        <div className="space-y-4 rounded-2xl border border-space-700 bg-[#03040b] p-4">
          <Stage3D viewBox={VIEW} label={t('A vertical stick at noon with the Sun above and its shadow on the ground', 'நண்பகலில் நேர்க்குச்சி, மேலே சூரியன், தரையில் நிழல்')} items={items} lift={330} sky="linear-gradient(#12265a, #3a63a8 75%)" className="w-full rounded-xl">
            {(flat) => (<>
            {flat && <rect y="235" width="640" height="55" fill="#3b2a1c" />}
            {flat && <path d={`M${base} 30A205 205 0 0 1 ${base + 140} ${235 - Math.sqrt(205 ** 2 - 140 ** 2)}M${base} 30A205 205 0 0 0 ${base - 86} ${235 - Math.sqrt(205 ** 2 - 86 ** 2)}`} fill="none" stroke="#34406f" strokeDasharray="3 7" strokeWidth={2} />}
            <line x1={sun.x} y1={sun.y} x2={tip} y2={235} stroke="var(--color-sun)" strokeOpacity={0.55} strokeWidth={2} strokeDasharray="6 6" />
            {flat && <circle cx={sun.x} cy={sun.y} r={20} fill="#ffd27a" />}
            {flat && <line x1={base} y1={239} x2={tip} y2={239} stroke="#05060f" strokeWidth={9} strokeLinecap="round" />}
            {flat && <line x1={base} y1={235} x2={base} y2={235 - STICK * k} stroke="#d9a566" strokeWidth={8} strokeLinecap="round" />}
            <text x={base + 16} y={170} fontSize={21} fill="var(--color-star)">720</text>
            <text x={16} y={272} fontSize={20} fill="var(--color-star)">{t('← North', '← வடக்கு')}</text>
            <text x={624} y={272} fontSize={20} fill="var(--color-star)" textAnchor="end">{t('South →', 'தெற்கு →')}</text>
            <text x={320} y={273} fontSize={22} fontWeight={700} fill="var(--color-sun)" textAnchor="middle">{zero ? t('no shadow', 'நிழல் இல்லை') : t(`shadow ${length.toFixed(0)}`, `நிழல் ${length.toFixed(0)}`)}</text>
            </>)}
          </Stage3D>
          <Slider label={t('Day of the year (at noon)', 'ஆண்டின் நாள் (நண்பகல்)')} value={day} min={1} max={365} onChange={setDay} display={dayLabel(day, lang)} accent="var(--color-sun)" />
          <div className="flex flex-wrap gap-2">
            {[EQUINOX, ...zeros].map((d, i) => (
              <button key={d} type="button" onClick={() => setDay(d)} className="rounded-full border border-space-600 px-4 py-1.5 text-sm text-dim hover:text-star">
                {i === 0 ? t('Equinox', 'சம இரவு நாள்') : `${t('No-shadow day', 'நிழலில்லா நாள்')}: ${dayLabel(d, lang)}`}
              </button>
            ))}
          </div>
        </div>
      }
      notesBeside
      panel={
        <>
          <Callout>{zero ? t('The Sun is straight overhead!', 'சூரியன் நேர் தலைக்கு மேலே!') : zenith > 0 ? t('Sun to the south, shadow to the north', 'சூரியன் தெற்கே, நிழல் வடக்கே') : t('Sun to the north, shadow to the south', 'சூரியன் வடக்கே, நிழல் தெற்கே')}</Callout>
          <Panel className="space-y-4">
            <Segmented label={t('Town', 'ஊர்')} value={place} options={(Object.keys(PLACES) as Place[]).map((p) => ({ value: p, label: t(...PLACES[p].name) }))} onChange={setPlace} />
            <Stat label={t(`Equinox shadow at ${name[0]}`, `சம இரவு நாள் நிழல்: ${name[1]}`)} value={(STICK * Math.tan(lat * RAD)).toFixed(0)} hint={t(`Latitude ${lat}° N`, `அகலாங்கு ${lat}° வ`)} />
          </Panel>
          <Panel>
            <p>{t('Their 144 gives 11.3° N. Thiruvarur is at 10.8° N: only about 55 km out, with a stick.', 'அவர்களின் 144 தருவது 11.3° வடக்கு. திருவாரூர் இருப்பது 10.8° வடக்கு: ஒரு குச்சியைக் கொண்டு வெறும் 55 கி.மீ பிழை.')}</p>
          </Panel>
          <BasicOnly>
            <Panel><p className="text-dim">{t('Do this at school: on a no-shadow day, stand a bottle on level ground at local noon and watch its shadow vanish.', 'பள்ளியில் செய்யுங்கள்: நிழலில்லா நாளில் சமதளத்தில் ஒரு பாட்டிலை வைத்து, உள்ளூர் நண்பகலில் நிழல் மறைவதைப் பாருங்கள்.')}</p></Panel>
          </BasicOnly>
          <Advanced title={t('Eclipses to the minute', 'நிமிடத் துல்லியக் கிரகணங்கள்')}>
            <p>{t('On the equinox, tan(latitude) = shadow ÷ stick = 144 ÷ 720 = 0.2. With such numbers, shells for counters and tables known by heart, a Tamil calculator predicted how long the lunar eclipse of 30 August 1765 would last. Le Gentil found it 41 seconds short; Tobias Mayer’s European tables were 68 seconds out.', 'சம இரவு நாளில், tan(அகலாங்கு) = நிழல் ÷ குச்சி = 144 ÷ 720 = 0.2. இத்தகைய எண்கள், சோழிகள், மனப்பாட அட்டவணைகளைக் கொண்டு 1765 ஆகஸ்ட் 30 நிலவு கிரகணம் நீடிக்கும் நேரத்தை ஒரு தமிழ்க் கணிதர் கணித்தார். அது 41 வினாடி மட்டுமே குறைவு என்று லெ ஜாந்தீ கண்டார்; டோபியாஸ் மேயரின் ஐரோப்பிய அட்டவணையில் 68 வினாடி பிழை.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
