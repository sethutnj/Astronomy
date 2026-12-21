import { useState } from 'react'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'
import { Term } from '../../components/Term'
import { useLang } from '../../hooks/useLang'
import { usePlayLoop } from '../../hooks/usePlayLoop'

type Bi = readonly [en: string, ta: string]
const MINUTE = 60
const HOUR = 3600
const YEAR = 3.156e7
type Place = { id: string; name: Bi; to: Bi; /** Seconds light needs, and seconds the picture takes. */ light: number; show: number; time: Bi; far: Bi; car: Bi; note: Bi; item: Item }

/** Average distances. "By car" is driving without a stop at 100 km/h. */
const PLACES: Place[] = [
  { id: 'moon', name: ['Moon', 'நிலா'], to: ['to the Moon', 'நிலாவை அடைய'], light: 1.28, show: 1.28, time: ['1.3 seconds', '1.3 வினாடி'], far: ['384,400 km', '3,84,400 கி.மீ'], car: ['160 days', '160 நாட்கள்'], note: ['You just watched this one at its true speed.', 'இதை உண்மையான வேகத்திலேயே பார்த்தீர்கள்.'], item: { k: 'moon', x: 780, y: 210, r: 46, detail: 3 } },
  { id: 'sun', name: ['Sun', 'சூரியன்'], to: ['to the Sun', 'சூரியனை அடைய'], light: 499, show: 4, time: ['8 minutes 19 seconds', '8 நிமிடம் 19 வினாடி'], far: ['150 million km', '15 கோடி கி.மீ'], car: ['170 years', '170 ஆண்டுகள்'], note: ['So we see the Sun as it was 8 minutes ago.', 'எனவே 8 நிமிடங்களுக்கு முன் இருந்த சூரியனையே பார்க்கிறோம்.'], item: { k: 'sun', x: 780, y: 210, r: 74, detail: 3 } },
  { id: 'neptune', name: ['Neptune', 'நெப்டியூன்'], to: ['to Neptune', 'நெப்டியூனை அடைய'], light: 4.17 * HOUR, show: 5, time: ['about 4 hours', 'சுமார் 4 மணி நேரம்'], far: ['4.5 billion km', '450 கோடி கி.மீ'], car: ['5,100 years', '5,100 ஆண்டுகள்'], note: ['This is the farthest planet from the Sun.', 'சூரியனிலிருந்து மிகத் தொலைவில் உள்ள கோள் இது.'], item: { k: 'planet', id: 'neptune', x: 780, y: 210, r: 56, detail: 2 } },
  { id: 'proxima', name: ['Nearest star', 'அருகிலுள்ள விண்மீன்'], to: ['to Proxima Centauri', 'பிராக்சிமா சென்டாரியை அடைய'], light: 4.24 * YEAR, show: 6, time: ['4.2 years', '4.2 ஆண்டுகள்'], far: ['40 trillion km', '40 லட்சம் கோடி கி.மீ'], car: ['46 million years', '4.6 கோடி ஆண்டுகள்'], note: ['And this is the nearest star after the Sun.', 'சூரியனுக்கு அடுத்து மிக அருகிலுள்ள விண்மீனே இதுதான்.'], item: { k: 'star', type: 'dwarf', color: '#ff6a3c', x: 780, y: 210, r: 42, halo: 66, detail: 2 } },
  { id: 'andromeda', name: ['Next big galaxy', 'அடுத்த பெரிய திரள்'], to: ['to the Andromeda Galaxy', 'ஆண்ட்ரோமெடா திரளை அடைய'], light: 2.5e6 * YEAR, show: 7, time: ['2.5 million years', '25 லட்சம் ஆண்டுகள்'], far: ['24 million trillion km', '2.4 × 10¹⁹ கி.மீ'], car: ['27 trillion years', '27 லட்சம் கோடி ஆண்டுகள்'], note: ['The light we see tonight left before our species existed.', 'இன்று நாம் காணும் ஒளி நம் இனம் தோன்றும் முன்பே புறப்பட்டது.'], item: { k: 'galaxy', type: 'Sb', x: 780, y: 210, r: 96, pitch: 24, tilt: 28 } },
]

const VIEW = [0, 0, 900, 420] as const
const FROM = 176
const TO = 700

/** The light's own clock, in whichever unit reads best. */
function clockOf(seconds: number, end: number, t: (en: string, ta: string) => string) {
  const [unit, en, ta] = end < 100 ? [1, 'seconds', 'வினாடி'] as const : end < HOUR ? [MINUTE, 'minutes', 'நிமிடம்'] as const : end < YEAR ? [HOUR, 'hours', 'மணி நேரம்'] as const : [YEAR, 'years', 'ஆண்டுகள்'] as const
  const v = seconds / unit
  return `${end / unit > 1000 ? Math.round(v).toLocaleString(t('en-US', 'en-IN')) : v.toFixed(1)} ${t(en, ta)}`
}

export function HowBigSlide() {
  const { lang, t } = useLang()
  const ta = lang === 'ta'
  const [id, setId] = useState('moon')
  const [done, setDone] = useState(0)
  const [flying, setFlying] = useState(false)
  const place = PLACES.find((p) => p.id === id)!
  usePlayLoop(flying, (dt) => {
    const next = Math.min(1, done + dt / place.show)
    setDone(next)
    if (next === 1) setFlying(false)
  })
  const send = (to: string) => {
    setId(to)
    setDone(0)
    setFlying(true)
  }
  const x = FROM + (TO - FROM) * done
  const faster = place.light / place.show
  const items: Item[] = [{ k: 'earth', x: 100, y: 210, r: 62, detail: 4, turn: -170, sun: [0.5, 0.5, 0.7], night: 0.15 }, place.item]
  return (
    <DemoSlide
      title={t('Space is really, really big', 'விண்வெளி மிக மிகப் பெரியது')}
      lead={ta ? <>ஒளியே மிக வேகமானது: ஒரு வினாடியில் 3 லட்சம் கி.மீ. பூமியிலிருந்து ஓர் ஒளிக்கீற்றை அனுப்பி, அது எவ்வளவு நேரம் எடுக்கிறது என்று பாருங்கள்.</> : <>Nothing is faster than <Term id="speed-of-light">light</Term>: 300,000 km every second. Send a flash from Earth and see how long it needs. Where will you send it?</>}
      visual={
        <Stage3D
          viewBox={VIEW}
          className="w-full"
          label={t(`Light on its way ${place.to[0]}`, `${place.to[1]}ச் செல்லும் ஒளி`)}
          items={items}
          under={<>
            <line x1={FROM} x2={TO - 8} y1={210} y2={210} stroke="#4b5794" strokeWidth={2} strokeDasharray="2 9" strokeLinecap="round" />
            <defs><linearGradient id="flash" x1={0} x2={1}><stop offset="0" stopColor="#ffe08a" stopOpacity={0} /><stop offset="1" stopColor="#ffe9b0" /></linearGradient></defs>
          </>}
        >
          {(flat) => (<>
            {flat && <><circle cx={100} cy={210} r={62} fill="#1d5f9e" /><circle cx={780} cy={210} r={50} fill="#8b8d98" /></>}
            {done > 0 && done < 1 && <><rect x={Math.max(FROM, x - 90)} y={207} width={Math.min(90, x - FROM)} height={6} fill="url(#flash)" /><circle cx={x} cy={210} r={9} fill="#fff3cf" /></>}
            <g textAnchor="middle" fill="#f5f3e7" fontWeight={700} fontSize={21}>
              <text x={100} y={312}>{t('Earth', 'பூமி')}</text>
              <text x={780} y={338} fontSize={ta ? 17 : 21}>{t(...place.name)}</text>
              <text x={(FROM + TO) / 2} y={124} fontSize={ta ? 34 : 44} fontWeight={800} className="tabular-nums">{clockOf(place.light * done, place.light, t)}</text>
              <text x={(FROM + TO) / 2} y={158} fontSize={17} fontWeight={500} fill="#c3c8e6">{faster < 2 ? t('true speed', 'உண்மையான வேகம்') : t(`shown ${Number(faster.toPrecision(2)).toLocaleString('en-US')} times faster`, `${Number(faster.toPrecision(2)).toLocaleString('en-IN')} மடங்கு வேகமாகக் காட்டப்படுகிறது`)}</text>
            </g>
          </>)}
        </Stage3D>
      }
      panel={
        <>
          <Panel>
            <div role="group" aria-label={t('Send light to', 'ஒளியை அனுப்பும் இடம்')} className="grid grid-cols-2 gap-2">
              {PLACES.map((p) => (
                <button key={p.id} type="button" aria-pressed={p.id === id} onClick={() => send(p.id)} className={`rounded-xl border px-3 py-2 font-semibold ${ta ? 'text-sm' : 'text-base'} ${p.id === id ? 'border-tasc bg-tasc/15 text-star' : 'border-space-600 text-dim hover:border-star hover:text-star'}`}>{t(...p.name)}</button>
              ))}
              <button type="button" onClick={() => send(id)} className={`rounded-xl bg-sun px-3 py-2 font-semibold text-space-950 ${ta ? 'text-sm' : 'text-base'}`}>{t('Send again', 'மீண்டும் அனுப்பு')}</button>
            </div>
          </Panel>
          <Callout>{done === 1 ? `${t('Light needs', 'ஒளிக்கு')} ${t(...place.time)}${ta ? '' : ` ${place.to[0]}`}` : flying ? t('On its way…', 'சென்றுகொண்டிருக்கிறது…') : t('Choose where to send the light', 'ஒளியை அனுப்பும் இடத்தைத் தேர்ந்தெடுங்கள்')}</Callout>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label={t('Distance', 'தொலைவு')} value={t(...place.far)} />
            <Stat label={t('By car, non-stop', 'காரில், நிற்காமல்')} value={t(...place.car)} hint={t('at 100 km/h', 'மணிக்கு 100 கி.மீ')} />
          </Panel>
          {done === 1 && <Panel><p className="text-star">{t(...place.note)}</p></Panel>}
          <BasicOnly>
            {ta ? <p className="text-dim">ஒளி ஓர் ஆண்டில் செல்லும் தொலைவு ஓர் <Term id="light-year">ஒளியாண்டு</Term>. எனவே அருகிலுள்ள விண்மீன் 4.2 ஒளியாண்டுகள் தொலைவில் உள்ளது.</p> : <p className="text-dim">The distance light covers in a year is one <Term id="light-year">light-year</Term>. So the nearest star is 4.2 light-years away.</p>}
          </BasicOnly>
          <Advanced title={t('Work it out', 'கணக்கிட்டுப் பாருங்கள்')}>
            {ta ? <p>நேரம் = தொலைவு ÷ வேகம். 1 <Term id="au">AU</Term> ≈ 1.496 × 10⁸ கி.மீ, c ≈ 3.0 × 10⁵ கி.மீ/வி எனில்:</p> : <p>Time = distance ÷ speed. With 1 <Term id="au">AU</Term> ≈ 1.496 × 10⁸ km and c ≈ 3.0 × 10⁵ km/s:</p>}
            <p className="my-3 font-mono text-star">{t('t = 1.496 × 10⁸ ÷ 3.0 × 10⁵ ≈ 499 s ≈ 8 min 19 s', 't = 1.496 × 10⁸ ÷ 3.0 × 10⁵ ≈ 499 வி ≈ 8 நிமி 19 வி')}</p>
            <p>{t('One light-year = c × 1 year ≈ 3.0 × 10⁵ km/s × 3.156 × 10⁷ s ≈ 9.46 × 10¹² km.', 'ஓர் ஒளியாண்டு = c × 1 ஆண்டு ≈ 3.0 × 10⁵ கி.மீ/வி × 3.156 × 10⁷ வி ≈ 9.46 × 10¹² கி.மீ.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
