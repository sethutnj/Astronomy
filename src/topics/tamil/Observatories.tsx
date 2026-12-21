import { useState } from 'react'
import { Callout, DemoSlide, Panel } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'
import { useLang } from '../../hooks/useLang'
import type { Bi } from './lib'

type Site = { name: Bi; since: string; lat: number; lon: number; side: 'l' | 'r'; dy?: number; what: Bi; found: Bi }

/** A simplified outline of Tamil Nadu: [longitude, latitude]. */
const OUTLINE: [number, number][] = [
  [80.33, 13.45], [80.3, 13.05], [80.2, 12.6], [79.95, 12.15], [79.8, 11.75], [79.77, 11.35], [79.85, 10.9], [79.87, 10.3], [79.5, 10.28], [79.2, 10.05], [78.95, 9.65], [79.0, 9.33], [79.3, 9.25], [78.9, 9.2], [78.4, 9.08], [78.15, 8.85], [78.15, 8.5], [77.95, 8.3], [77.55, 8.08], [77.1, 8.3], [77.25, 8.75], [77.2, 9.3], [77.35, 9.6], [77.2, 10.1], [76.85, 10.3], [76.9, 10.8], [76.5, 11.2], [76.4, 11.6], [76.9, 11.75], [77.4, 11.75], [77.75, 12.1], [77.55, 12.6], [78.0, 12.8], [78.5, 12.75], [78.65, 13.0], [79.2, 13.05], [79.45, 13.3], [80.0, 13.5],
]

const SITES: Site[] = [
  { name: ['Chennai', 'சென்னை'], since: '1792', lat: 13.08, lon: 80.27, side: 'l', dy: -8, what: ['Madras Observatory: star catalogues, timekeeping, and the meridian that Indian maps were measured from.', 'மதராஸ் வானாய்வகம்: விண்மீன் பட்டியல்கள், நேரக் கணக்கு, இந்திய வரைபடங்களுக்கு அடிப்படையான தீர்க்கக்கோடு.'], found: ['1861: Norman Pogson discovers the asteroid 67 Asia. 1867: Ragoonatha Chary finds the variable star R Reticuli.', '1861: நார்மன் பாக்சன் 67 ஏசியா என்ற சிறுகோளைக் கண்டறிந்தார். 1867: ரகுநாதாச்சாரி R ரெடிகுலி என்ற மாறொளிர் விண்மீனைக் கண்டறிந்தார்.'] },
  { name: ['Kodaikanal', 'கொடைக்கானல்'], since: '1899', lat: 10.23, lon: 77.47, side: 'r', what: ['A Sun observatory 2,343 m up in the Palani hills, with photographs of the Sun going back more than a century.', 'பழனி மலையில் 2,343 மீ உயரத்தில் உள்ள சூரிய வானாய்வகம்; நூறாண்டுக்கும் மேலான சூரியப் படங்கள் இங்குள்ளன.'], found: ['1909: John Evershed sees gas flowing outwards in sunspots.', '1909: சூரியப் புள்ளிகளில் வாயு வெளிநோக்கிப் பாய்வதை ஜான் எவர்ஷெட் கண்டார்.'] },
  { name: ['Kavalur', 'காவலூர்'], since: '1968', lat: 12.58, lon: 78.83, side: 'l', dy: 6, what: ['Vainu Bappu Observatory in the Javadi hills. Its 2.3 m telescope, designed and built in India, opened in 1986.', 'ஜவ்வாது மலையில் உள்ள வைணு பாப்பு வானாய்வகம். இந்தியாவிலேயே வடிவமைத்துக் கட்டப்பட்ட 2.3 மீ தொலைநோக்கி 1986-இல் திறக்கப்பட்டது.'], found: ['1972: signs of an atmosphere on Jupiter’s moon Ganymede. 1977: helps confirm the rings of Uranus. 1988: the asteroid 4130 Ramanujan.', '1972: வியாழனின் நிலவான கனிமீடில் வளிமண்டல அறிகுறி. 1977: யுரேனஸின் வளையங்களை உறுதிசெய்ய உதவியது. 1988: 4130 ராமானுஜன் சிறுகோள்.'] },
  { name: ['Ooty', 'உதகை'], since: '1970', lat: 11.38, lon: 76.67, side: 'r', what: ['A radio telescope 530 m long and 30 m wide, designed under Govind Swarup.', '530 மீ நீளமும் 30 மீ அகலமும் கொண்ட வானொலித் தொலைநோக்கி; கோவிந்த் ஸ்வரூப் தலைமையில் வடிவமைக்கப்பட்டது.'], found: ['Measured the sizes of hundreds of distant radio galaxies as the Moon passed in front of them.', 'நிலா முன்னால் கடக்கும்போது, நூற்றுக்கணக்கான தொலைதூர வானொலி விண்மீன் திரள்களின் அளவை அளந்தது.'] },
  { name: ['Kolli Hills', 'கொல்லிமலை'], since: '2026', lat: 11.25, lon: 78.35, side: 'r', what: ['Tamil Nadu’s first dark sky park, in the Ariyur Shola forest of Namakkal district.', 'தமிழ்நாட்டின் முதல் இருள்வானப் பூங்கா; நாமக்கல் மாவட்டம் அரியூர் சோலைக் காட்டில் உள்ளது.'], found: ['Its job is to protect the night: about 1.5 km around it is kept free of artificial light.', 'இரவைக் காப்பதே இதன் பணி: சுற்றிலும் சுமார் 1.5 கி.மீ வரை செயற்கை ஒளி இல்லை.'] },
]

const px = (lon: number) => 130 + (lon - 76.3) * 92
const py = (lat: number) => 20 + (13.6 - lat) * 92

const COAST = OUTLINE.map(([a, b]) => [px(a), py(b)] as const)
const HILLS = SITES.filter((s) => s.name[0] !== 'Chennai').map((s) => [px(s.lon), py(s.lat)] as const)

const VIEW = [112, 14, 400, 530] as const

export function ObservatoriesSlide() {
  const { t } = useLang()
  const [idx, setIdx] = useState(2)
  const s = SITES[idx]

  const items: Item[] = [
    { k: 'land', outline: COAST, hills: HILLS },
    { k: 'gem', x: px(79.14), y: py(10.79), r: 13, z: 40, color: '#f47721' },
    ...SITES.map((q, i): Item => ({ k: 'ball', x: px(q.lon), y: py(q.lat), r: i === idx ? 12 : 10, z: 46, color: i === idx ? '#ffb347' : '#f5f3e7', glow: true })),
  ]

  return (
    <DemoSlide
      title={t('Tamil Nadu’s windows on the sky', 'வானத்தை நோக்கும் தமிழ்நாட்டுச் சன்னல்கள்')}
      lead={t('Modern astronomy in India began here in 1786, and the hills still hold some of the country’s most important telescopes. Choose a place.', 'இந்தியாவின் நவீன வானியல் 1786-இல் இங்கேதான் தொடங்கியது; நாட்டின் முக்கியத் தொலைநோக்கிகள் சில இன்றும் இம்மலைகளில் உள்ளன. ஓர் இடத்தைத் தேர்ந்தெடுங்கள்.')}
      visual={
        <div className="flex flex-col items-center justify-evenly gap-3 rounded-2xl border border-space-700 bg-[#03040b] p-3 sm:flex-row">
          <Stage3D viewBox={VIEW} label={t('Map of Tamil Nadu with five astronomy sites', 'ஐந்து வானியல் இடங்களுடன் தமிழ்நாட்டு வரைபடம்')} items={items} lift={-310} className="w-[20.4rem] max-w-full shrink-0">
            {(flat) => (<>
            {flat && <path d={`M${OUTLINE.map(([a, b]) => `${px(a).toFixed(0)} ${py(b).toFixed(0)}`).join('L')}Z`} fill="#11163a" stroke="#4a5284" strokeWidth={2.5} strokeLinejoin="round" />}
            <g>
              {flat && <path d={`M${px(79.14)} ${py(10.79) - 9}l9 9-9 9-9-9z`} fill="var(--color-tasc)" />}
              <text x={px(79.14) + 16} y={py(10.79) + 32} fontSize={21} textAnchor="middle" fill="#ffc08f">{t('Thanjavur', 'தஞ்சாவூர்')}</text>
            </g>
            {SITES.map((q, i) => {
              const on = i === idx
              const cx = px(q.lon)
              const cy = py(q.lat)
              return (
                <g key={q.name[0]} className="cursor-pointer" onClick={() => setIdx(i)}>
                  <circle cx={cx} cy={cy} r={24} fill="transparent" />
                  {on && <circle cx={cx} cy={cy} r={16} fill="none" stroke="var(--color-sun)" strokeWidth={2.5} />}
                  {flat && <circle cx={cx} cy={cy} r={9} fill={on ? 'var(--color-sun)' : 'var(--color-star)'} />}
                  <text x={cx + (q.side === 'r' ? 22 : -22)} y={cy + 6 + (q.dy ?? 0)} textAnchor={q.side === 'r' ? 'start' : 'end'} fontSize={23} fontWeight={on ? 700 : 500} fill={on ? 'var(--color-sun)' : 'var(--color-star)'}>{t(...q.name)}</text>
                </g>
              )
            })}
            </>)}
          </Stage3D>
          <div className="flex flex-wrap justify-center gap-2 sm:w-44 sm:flex-col">
            {SITES.map((q, i) => (
              <button key={q.name[0]} type="button" aria-pressed={i === idx} onClick={() => setIdx(i)} className={`rounded-full border px-4 py-1.5 text-base ${i === idx ? 'border-sun text-star' : 'border-space-600 text-dim hover:text-star'}`}>{t(...q.name)}</button>
            ))}
          </div>
        </div>
      }
      notesBeside
      panel={
        <>
          <Callout>{t(...s.name)} · {t(`since ${s.since}`, `${s.since} முதல்`)}</Callout>
          <Panel><p className="text-lg leading-relaxed">{t(...s.what)}</p></Panel>
          <Panel>
            <p className="font-semibold text-star">{t('What it gave us', 'நமக்குக் கிடைத்தது')}</p>
            <p className="mt-1">{t(...s.found)}</p>
          </Panel>
          <BasicOnly>
            <Panel><p className="text-dim">{t('Four of the five are on hills. What does a telescope gain from being up there?', 'ஐந்தில் நான்கு மலைகளில் உள்ளன. அங்கே இருப்பதால் தொலைநோக்கிக்கு என்ன நன்மை?')}</p></Panel>
          </BasicOnly>
          <Advanced title={t('A telescope tilted to fit the Earth', 'பூமிக்கு ஏற்பச் சாய்ந்த தொலைநோக்கி')}>
            <p>{t('The Ooty telescope lies along a hillside that slopes about 11°, the same as its latitude. That makes its long axis parallel to Earth’s, so turning about one axis tracks a source for nearly 10 hours.', 'உதகைத் தொலைநோக்கி சுமார் 11° சாய்ந்த மலைச்சரிவில் அமைந்துள்ளது; அதன் அகலாங்கும் அதுவே. இதனால் அதன் நீள அச்சு பூமியின் அச்சுக்கு இணையாகிறது; ஒரே அச்சில் திருப்பி ஒரு பொருளைச் சுமார் 10 மணி நேரம் தொடரலாம்.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
