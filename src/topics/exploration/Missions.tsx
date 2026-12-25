import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import type { Bi } from '../tamil/lib'
import { useState } from 'react'
import { Callout, DemoSlide, Panel } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

type Mission = { year: number; name: Bi; who: string; color: string; text: Bi }

/** Agencies in Tamil: used for the label above each mission and for the key. */
const AGENCY_TA: Record<string, string> = {
  USSR: 'சோவியத் ஒன்றியம்',
  NASA: 'நாசா',
  ISRO: 'இஸ்ரோ',
  'NASA / ESA': 'நாசா / ESA',
  'NASA / ESA / CSA': 'நாசா / ESA / CSA',
  International: 'பன்னாட்டு',
  'USSR / ISRO': 'சோவியத் ஒன்றியம் / இஸ்ரோ',
  'NASA & partners': 'நாசா, கூட்டாளிகள்',
}

const AGENCY_COLOR: Record<string, string> = {
  USSR: '#f87171',
  NASA: '#60a5fa',
  ISRO: '#fb923c',
  'NASA / ESA': '#60a5fa',
  'NASA / ESA / CSA': '#60a5fa',
  International: '#a78bfa',
  'USSR / ISRO': '#fb923c',
}

const MISSIONS: Mission[] = [
  { year: 1957, name: bi('Sputnik 1', 'ஸ்புட்னிக் 1'), who: 'USSR', text: bi('The first artificial satellite. A 58 cm metal ball that beeped radio signals as it circled Earth every 96 minutes. The Space Age begins.', 'முதல் செயற்கைத் துணைக்கோள். 58 செ.மீ உலோகப் பந்து; 96 நிமிடத்துக்கு ஒருமுறை பூமியைச் சுற்றியபடி “பீப்” ரேடியோ ஒலி அனுப்பியது. விண்வெளி யுகம் தொடங்குகிறது.') },
  { year: 1961, name: bi('Yuri Gagarin', 'யூரி ககாரின்'), who: 'USSR', text: bi('Aboard Vostok 1, Gagarin becomes the first human in space, orbiting Earth once in 108 minutes.', 'வோஸ்டாக் 1-இல் ககாரின் விண்வெளிக்குச் சென்ற முதல் மனிதரானார்; 108 நிமிடத்தில் பூமியை ஒருமுறை சுற்றினார்.') },
  { year: 1969, name: bi('Apollo 11', 'அப்பல்லோ 11'), who: 'NASA', text: bi('Neil Armstrong and Buzz Aldrin walk on the Moon. In total, 12 astronauts walked on the Moon between 1969 and 1972.', 'நீல் ஆம்ஸ்ட்ராங்கும் பஸ் ஆல்ட்ரினும் நிலாவில் நடந்தார்கள். 1969 முதல் 1972 வரை மொத்தம் 12 வீரர்கள் நிலாவில் நடந்தனர்.') },
  { year: 1975, name: bi('Aryabhata', 'ஆரியபட்டா'), who: 'USSR / ISRO', text: bi('India’s first satellite, built by ISRO and launched on a Soviet rocket. Named after the 5th-century Indian astronomer.', 'இந்தியாவின் முதல் துணைக்கோள்; இஸ்ரோ உருவாக்கியது, சோவியத் ராக்கெட்டில் ஏவப்பட்டது. 5-ஆம் நூற்றாண்டு இந்திய வானியலாளரின் பெயர் சூட்டப்பட்டது.') },
  { year: 1977, name: bi('Voyager 1 & 2', 'வாயேஜர் 1, 2'), who: 'NASA', text: bi('Twin probes that toured Jupiter, Saturn, Uranus and Neptune. Voyager 1 is now in interstellar space, the farthest human-made object.', 'வியாழன், சனி, யுரேனஸ், நெப்டியூன் கோள்களைக் கடந்த இரட்டை விண்கலங்கள். வாயேஜர் 1 இப்போது விண்மீன்களுக்கு இடைப்பட்ட வெளியில் உள்ளது; மனிதர் உருவாக்கியவற்றில் மிகத் தொலைவில் இருப்பது அதுவே.') },
  { year: 1984, name: bi('Rakesh Sharma', 'ராகேஷ் சர்மா'), who: 'USSR / ISRO', text: bi('The first Indian in space, aboard Soyuz T-11. Asked how India looked from space, he replied “Saare Jahan Se Achha”.', 'சோயுஸ் T-11-இல் விண்வெளிக்குச் சென்ற முதல் இந்தியர். விண்வெளியிலிருந்து இந்தியா எப்படித் தெரிகிறது என்று கேட்டபோது, “சாரே ஜஹான் சே அச்சா” என்றார்.') },
  { year: 1990, name: bi('Hubble Space Telescope', 'ஹபிள் விண்வெளித் தொலைநோக்கி'), who: 'NASA / ESA', text: bi('A telescope above the blurring atmosphere. It helped pin down the age of the Universe and discover dark energy.', 'படத்தை மங்கச் செய்யும் வளிமண்டலத்துக்கு மேலே ஒரு தொலைநோக்கி. பிரபஞ்சத்தின் வயதைத் துல்லியமாக்கவும் இருண்ட ஆற்றலைக் கண்டறியவும் உதவியது.') },
  { year: 2000, name: bi('ISS crewed', 'விண்வெளி நிலையத்தில் மனிதர்கள்'), who: 'International', text: bi('Since November 2000, people have lived on the International Space Station without a break.', 'நவம்பர் 2000 முதல் பன்னாட்டு விண்வெளி நிலையத்தில் மனிதர்கள் இடைவிடாமல் வாழ்ந்து வருகிறார்கள்.') },
  { year: 2008, name: bi('Chandrayaan-1', 'சந்திரயான்-1'), who: 'ISRO', text: bi('India’s first Moon mission. Its instruments helped find water molecules on the lunar surface.', 'இந்தியாவின் முதல் நிலாப் பயணம். நிலா மேற்பரப்பில் நீர் மூலக்கூறுகளைக் கண்டறிய அதன் கருவிகள் உதவின.') },
  { year: 2012, name: bi('Curiosity', 'கியூரியாசிட்டி'), who: 'NASA', text: bi('A car-sized rover lands on Mars and finds that Gale Crater once held a lake that could have supported microbes.', 'கார் அளவிலான ஊர்தி செவ்வாயில் இறங்கியது; கேல் பள்ளத்தில் முன்பு நுண்ணுயிர்கள் வாழத் தகுந்த ஏரி இருந்ததைக் கண்டறிந்தது.') },
  { year: 2014, name: bi('Mangalyaan', 'மங்கள்யான்'), who: 'ISRO', text: bi('The Mars Orbiter Mission reaches Mars on its first attempt (launched 2013, arrived 2014), at a cost lower than many films.', 'முதல் முயற்சியிலேயே செவ்வாயை அடைந்தது (ஏவியது 2013, அடைந்தது 2014); செலவு பல திரைப்படங்களை விடக் குறைவு.') },
  { year: 2015, name: bi('New Horizons at Pluto', 'புளூட்டோவில் நியூ ஹொரைசன்ஸ்'), who: 'NASA', text: bi('The first close-up of Pluto, revealing a giant heart-shaped plain of nitrogen ice.', 'புளூட்டோவின் முதல் அருகாமைப் படம்; இதய வடிவில் மிகப்பெரிய நைட்ரஜன் பனிச் சமவெளியைக் காட்டியது.') },
  { year: 2021, name: bi('Perseverance', 'பெர்சிவரன்ஸ்'), who: 'NASA', text: bi('A rover collecting Martian rock samples. Its helicopter, Ingenuity, made the first powered flight on another planet.', 'செவ்வாய்ப் பாறை மாதிரிகளைச் சேகரிக்கும் ஊர்தி. அதன் ‘இன்ஜெனுயிட்டி’ ஹெலிகாப்டர், வேறொரு கோளில் இயந்திர ஆற்றலால் பறந்த முதல் ஊர்தி.') },
  { year: 2021.9, name: bi('James Webb Space Telescope', 'ஜேம்ஸ் வெப் விண்வெளித் தொலைநோக்கி'), who: 'NASA / ESA / CSA', text: bi('Launched on 25 December 2021. Its infrared eye sees some of the first galaxies ever formed.', 'டிசம்பர் 25, 2021 அன்று ஏவப்பட்டது. அதன் அகச்சிவப்புக் கண் முதலில் உருவான சில விண்மீன் திரள்களைக் காண்கிறது.') },
  { year: 2022.8, name: bi('Artemis I', 'ஆர்ட்டெமிஸ் I'), who: 'NASA', text: bi('An uncrewed Orion capsule flies around the Moon and back: a test for returning humans to the Moon.', 'ஆளில்லா ஓரியன் கலம் நிலாவைச் சுற்றித் திரும்பியது: மனிதர்களை மீண்டும் நிலாவுக்கு அனுப்புவதற்கான சோதனை.') },
  { year: 2023.6, name: bi('Chandrayaan-3', 'சந்திரயான்-3'), who: 'ISRO', text: bi('Vikram lands near the Moon’s south pole on 23 August 2023: India becomes the 4th country to soft-land on the Moon, and the first near its south pole.', 'ஆகஸ்ட் 23, 2023 அன்று விக்ரம் நிலாவின் தென் துருவம் அருகே இறங்கியது: நிலாவில் மென்மையாகத் தரையிறங்கிய 4-ஆவது நாடு இந்தியா; தென் துருவம் அருகே முதல் நாடு.') },
  { year: 2024, name: bi('Aditya-L1', 'ஆதித்யா-L1'), who: 'ISRO', text: bi('India’s first solar observatory. It reached its watch-point (Lagrange point L1), 1.5 million km sunward, in January 2024.', 'இந்தியாவின் முதல் சூரிய ஆய்வுக்கலம். சூரியனை நோக்கி 15 லட்சம் கி.மீ தொலைவில் உள்ள L1 புள்ளியை ஜனவரி 2024-இல் அடைந்தது.') },
].map((m) => ({ ...m, color: AGENCY_COLOR[m.who] ?? '#fff' }))

const Y0 = 1953
const Y1 = 2028
const xOf = (y: number) => 20 + ((y - Y0) / (Y1 - Y0)) * 600

/** Where a mission's marker sits: alternately above and below the line. */
function spot(year: number, i: number) {
  const level = Math.floor(i / 2) % 2
  return { x: xOf(year), y: i % 2 === 0 ? 80 - level * 34 : 158 + level * 34 }
}

const VIEW = [0, 0, 640, 230] as const

export function MissionsSlide() {
  const { lang, t } = useLang()
  const [idx, setIdx] = useState(0)
  const m = MISSIONS[idx]

  const items: Item[] = [
    { k: 'rod', from: [10, 115], to: [630, 115], r: 3, color: '#4a5499' },
    ...MISSIONS.flatMap((mm, i): Item[] => {
      const { x, y } = spot(mm.year, i)
      const active = i === idx
      return [
        { k: 'rod', from: [x, 115], to: [x, y], r: active ? 1.8 : 0.8, color: mm.color },
        active ? { k: 'gem', x, y, r: 15, z: 12, color: mm.color } : { k: 'ball', x, y, r: 7.5, color: mm.color },
      ]
    }),
  ]

  return (
    <DemoSlide
      fact="missions"
      kicker="Space exploration · 1"
      title={t('Journey into space', 'விண்வெளிப் பயணம்')}
      lead={<>{lang === 'ta' ? <>70 ஆண்டுகளுக்குள், “பீப்” ஒலி எழுப்பும் உலோகப் பந்திலிருந்து செவ்வாயில் ரோபோக்கள், 10 லட்சம் கி.மீ-க்கு அப்பால் தொலைநோக்கிகள் வரை வந்துவிட்டோம். காலக்கோட்டில் ஒரு பயணத்தைக் கிளிக் செய்யுங்கள்.</> : <>In under 70 years, we went from a beeping metal ball to robots on Mars and telescopes a million kilometres away. Click a mission on the timeline.</>}</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-[#03040b] p-3">
          <Stage3D viewBox={VIEW} label={t('Timeline of space missions', 'விண்வெளிப் பயணங்களின் காலக்கோடு')} items={items} className="w-full">
            {(flat) => (<>
            {flat && <line x1={10} y1={115} x2={630} y2={115} stroke="var(--color-space-600)" strokeWidth={3} />}
            {[1960, 1970, 1980, 1990, 2000, 2010, 2020].map((y) => (
              <g key={y}>
                <line x1={xOf(y)} y1={108} x2={xOf(y)} y2={122} stroke="var(--color-space-600)" strokeWidth={2} />
                <text x={xOf(y)} y={138} fill="var(--color-dim)" fontSize={14} textAnchor="middle">{y}</text>
              </g>
            ))}
            {MISSIONS.map((mm, i) => {
              const { x, y } = spot(mm.year, i)
              const active = i === idx
              return (
                <g key={mm.name[0]} className="cursor-pointer" onClick={() => setIdx(i)}>
                  {flat && <line x1={x} y1={115} x2={x} y2={y} stroke={mm.color} strokeOpacity={active ? 1 : 0.4} />}
                  {flat && <circle cx={x} cy={115} r={active ? 7 : 4} fill={mm.color} />}
                  {flat && <circle cx={x} cy={y} r={active ? 10 : 6} fill={active ? mm.color : '#03040b'} stroke={mm.color} strokeWidth={2} />}
                  <circle cx={x} cy={y} r={16} fill="transparent" />
                  <title>{`${Math.floor(mm.year)} · ${t(...mm.name)}`}</title>
                </g>
              )
            })}
            </>)}
          </Stage3D>
          <div className="mt-3 flex items-center justify-between gap-3">
            <button type="button" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)} className="rounded-full border border-space-600 px-4 py-1.5 text-sm text-dim hover:text-star disabled:opacity-30">{t('← Earlier', '← முந்தைய')}</button>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-dim">
              {[['USSR', '#f87171'], ['NASA & partners', '#60a5fa'], ['ISRO', '#fb923c'], ['International', '#a78bfa']].map(([n, c]) => (
                <span key={n} className="flex items-center gap-1.5"><span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: c }} />{t(n, AGENCY_TA[n])}</span>
              ))}
            </div>
            <button type="button" disabled={idx === MISSIONS.length - 1} onClick={() => setIdx((i) => i + 1)} className="rounded-full border border-space-600 px-4 py-1.5 text-sm text-dim hover:text-star disabled:opacity-30">{t('Later →', 'அடுத்த →')}</button>
          </div>
        </div>
      }
      panel={
        <>
          <Callout color={m.color}>{Math.floor(m.year)} · {t(...m.name)}</Callout>
          <Panel>
            <div className="mb-1 text-xs font-semibold tracking-wider text-dim uppercase">{t(m.who, AGENCY_TA[m.who])}</div>
            <p className="text-lg leading-relaxed">{t(...m.text)}</p>
          </Panel>
          <BasicOnly>
            <Panel><p className="text-dim">{t('Question for the class: which mission would you have wanted to fly on, and why?', 'வகுப்புக்கு ஒரு கேள்வி: எந்தப் பயணத்தில் செல்ல விரும்பியிருப்பீர்கள்? ஏன்?')}</p></Panel>
          </BasicOnly>
          <Advanced title={t('Why it is hard', 'ஏன் இது கடினம்')}>
            <p>{t('Reaching orbit needs about 7.8 km/s sideways, plus ~1.5 km/s to fight gravity and air drag. The Moon needs another ~3 km/s, and landing softly needs more. Missions like Mangalyaan save fuel by slingshotting out from Earth over several orbits and launching when Mars is well placed, a window that comes only every 26 months.', 'சுற்றுப்பாதையை அடையப் பக்கவாட்டில் சுமார் 7.8 கி.மீ/வி வேகமும், ஈர்ப்பையும் காற்றுத் தடையையும் வெல்ல ~1.5 கி.மீ/வி-யும் தேவை. நிலாவுக்கு மேலும் ~3 கி.மீ/வி; மென்மையாகத் தரையிறங்க இன்னும் அதிகம். மங்கள்யான் போன்ற பயணங்கள் பூமியைப் பலமுறை சுற்றி வேகம் கூட்டி, செவ்வாய் சரியான இடத்தில் இருக்கும்போது புறப்பட்டு எரிபொருளைச் சேமிக்கின்றன; அந்த வாய்ப்பு 26 மாதங்களுக்கு ஒருமுறையே வரும்.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
