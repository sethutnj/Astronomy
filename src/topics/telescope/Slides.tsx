import { useState } from 'react'
import { Cut, InkMoon, InkPlanet, InkStar } from '../../components/ink/Ink'
import { Land } from '../../components/ink/InkStage'
import { blob, CHALK, PLATE_LINE } from '../../components/ink/shape'
import { useSlideNext } from '../../context/slide-keys'
import { useLang } from '../../hooks/useLang'
import { Ask } from '../concept/Ask'
import { Choices } from '../concept/Choices'
import { ConceptSlide } from '../concept/ConceptSlide'
import { Steps } from '../concept/Steps'
import { Title } from '../concept/Text'
import { useStep } from '../concept/useStep'
import type { Bi } from '../tamil/lib'
import { COAST, HILLS, px, py, SITES, VIEW } from '../tamil/sites'
import { Galileo, Hubble, Newton, Spyglass, Webb } from './Art'

const STORY = 'telescope'
const LEAD = 'mt-3 max-w-[36rem] text-lg leading-relaxed text-pretty lg:text-[1.2rem]'
const BIG = 'max-w-[35rem] font-display text-xl leading-relaxed font-bold text-pretty text-sun lg:text-[1.4rem]'

/** Width in metres, and the light collected next to a dark-adapted eye (7 mm). Webb and the ELT count their real mirror area. */
const SIZES: { name: Bi; metres: number; width: Bi; light: Bi }[] = [
  { name: ['Your eye', 'உங்கள் கண்'], metres: 0.007, width: ['7 mm', '7 மி.மீ'], light: ['Your pupil in the dark: a very small bucket.', 'இருட்டில் உங்கள் கண்மணி: மிகச் சிறிய வாளி.'] },
  { name: ['School telescope', 'பள்ளித் தொலைநோக்கி'], metres: 0.114, width: ['11 cm', '11 செ.மீ'], light: ['About 270 times the light your eye collects.', 'கண்ணைப் போல் ~270 மடங்கு ஒளி.'] },
  { name: ['Kavalur', 'காவலூர்'], metres: 2.34, width: ['2.3 m', '2.3 மீ'], light: ['About 110,000 times the light your eye collects.', 'கண்ணைப் போல் ~1.1 லட்சம் மடங்கு ஒளி.'] },
  { name: ['James Webb', 'ஜேம்ஸ் வெப்'], metres: 6.5, width: ['6.5 m', '6.5 மீ'], light: ['About 660,000 times the light your eye collects.', 'கண்ணைப் போல் ~6.6 லட்சம் மடங்கு ஒளி.'] },
  { name: ['ELT, being built', 'ELT (கட்டப்படுகிறது)'], metres: 39, width: ['39 m', '39 மீ'], light: ['About 25 million times the light your eye collects.', 'கண்ணைப் போல் ~2.5 கோடி மடங்கு ஒளி.'] },
]

export function LightSlide() {
  const { t } = useLang()
  const [picked, setPicked] = useState<number | null>(null)
  const [idx, setIdx] = useState(1)
  const pick = (i: number) => setPicked(i)
  useSlideNext(() => {
    if (picked === null) pick(1)
    else if (idx < SIZES.length - 1) setIdx(idx + 1)
    else return false
    return true
  })
  const s = SIZES[idx]
  // One scale for the mirror and the person beside it. The Watcher drawing is 122 units tall and stands for 1.6 m.
  const scale = Math.min(170, 500 / s.metres)
  const r = (s.metres * scale) / 2
  const person = (scale * 1.6) / 122
  const x = 1390 - Math.max(r, 60)
  return (
    <ConceptSlide
      label={t(`Drawing: a person beside a round mirror ${s.width[0]} wide, to the same scale`, `வரைபடம்: ${s.width[1]} அகல வட்ட ஆடியும் அருகில் ஒரு மனிதரும், ஒரே அளவுகோலில்`)}
      phoneView={[840, 90, 740, 600]}
      text={
        <>
          <Steps story={STORY} now={1} />
          <Title>{t('What does a telescope do?', 'தொலைநோக்கி எதற்கு?')}</Title>
          <Ask
            question={['What is its most important job?', 'அதன் மிக முக்கிய வேலை எது?']}
            options={[['Make things bigger', 'பெரிதாக்குவது'], ['Collect light', 'ஒளியைச் சேகரிப்பது'], ['Go closer to stars', 'விண்மீனை நெருங்குவது']]}
            answer={1}
            picked={picked}
            onPick={pick}
          />
          <div className={picked === null ? 'invisible' : ''}>
            <p className={LEAD}>{t('It is a bucket for light. A wider bucket shows fainter things, and finer detail.', 'அது ஒளியைப் பிடிக்கும் வாளி. அகலமானால் மேலும் தெரியும்.')}</p>
            <Choices label={['Size', 'அளவு']} options={SIZES.map((q) => q.name)} value={idx} onPick={setIdx} />
            <p aria-live="polite" className={`mt-4 ${BIG}`}>{t(...s.light)}</p>
          </div>
        </>
      }
    >
      <Cut d={blob(x, 640 - Math.max(r, 3) - 4, Math.max(r, 3), Math.max(r, 3), 3, 0.006)} fill="#a9bccb" bright w={r < 20 ? 1.5 : 4} edge={r < 20 ? 2 : 7} />
      {r > 20 && <path fill="none" strokeLinecap="round" d={`M${x - r * 0.7} ${636 - r * 1.15}A${r * 0.72} ${r * 0.72} 0 0 1 ${x - r * 0.1} ${636 - r * 1.71}`} stroke="#fff" strokeOpacity={0.55} strokeWidth={Math.max(2, r * 0.02)} />}
      <g transform={`translate(${1420 + 28 * person} 640) scale(${person})`}><path d="M0 -122a11 11 0 1 1 -.1 0ZM-15 -94Q0 -101 15 -94L18 -50L12 -48L11 -2H2L0 -44L-2 -2H-11L-12 -48L-18 -50Z" fill="#dfe6f7" /></g>
      <g textAnchor="middle" stroke="#070a19" strokeWidth={6} paintOrder="stroke">
        <text x={x} y={694} fontSize={32} fontWeight={800} fill="var(--color-sun)">{t(...s.width)}</text>
        {scale < 40 && <text x={1432} y={672} fontSize={20} fontWeight={600} textAnchor="start" fill="var(--color-star)">{t('← a person', '← ஒரு மனிதர்')}</text>}
        <text x={x} y={724} fontSize={22} fontWeight={600} fill="var(--color-star)">{t(...s.name)}</text>
      </g>
    </ConceptSlide>
  )
}

const HISTORY: { year: string; name: Bi; text: Bi; Art: () => React.ReactNode }[] = [
  { year: '1608', name: ['Hans Lipperhey', 'ஹான்ஸ் லிப்பர்ஹே'], text: ['A spectacle maker in the Netherlands asks for a patent. It is the first telescope we have a record of.', 'நெதர்லாந்தின் மூக்குக்கண்ணாடித் தயாரிப்பாளர் காப்புரிமை கேட்கிறார். நமக்குப் பதிவு கிடைத்த முதல் தொலைநோக்கி இதுதான்.'], Art: Spyglass },
  { year: '1610', name: ['Galileo Galilei', 'கலிலியோ கலிலி'], text: ['With a telescope he made himself, he sees four moons going round Jupiter. Not everything goes round the Earth.', 'தானே செய்த தொலைநோக்கியால், வியாழனைச் சுற்றும் நான்கு நிலவுகளைக் காண்கிறார். எல்லாமே பூமியைச் சுற்றவில்லை.'], Art: Galileo },
  { year: '1668', name: ['Isaac Newton', 'ஐசக் நியூட்டன்'], text: ['He builds the first working telescope with a mirror in place of the main lens. The biggest ones still use mirrors.', 'முதன்மை வில்லைக்குப் பதில் ஆடி கொண்ட, இயங்கும் முதல் தொலைநோக்கியை உருவாக்குகிறார். இன்றும் மிகப் பெரியவை ஆடி வகையே.'], Art: Newton },
  { year: '1990', name: ['Hubble', 'ஹபிள்'], text: ['A 2.4 m telescope goes into orbit, above the air that makes stars twinkle and blur.', '2.4 மீ தொலைநோக்கி சுற்றுப்பாதைக்குச் செல்கிறது; விண்மீன்களை மினுக்கி மங்கச் செய்யும் காற்றுக்கு மேலே.'], Art: Hubble },
  { year: '2021', name: ['James Webb', 'ஜேம்ஸ் வெப்'], text: ['Launched on 25 December. Its 6.5 m gold mirror collects infrared light, 1.5 million km from Earth.', 'டிசம்பர் 25-இல் ஏவப்பட்டது. பூமியிலிருந்து 15 லட்சம் கி.மீ தொலைவில், 6.5 மீ தங்கப் பூச்சு ஆடியால் அகச்சிவப்பு ஒளியைச் சேகரிக்கிறது.'], Art: Webb },
]

export function HistorySlide() {
  const { t } = useLang()
  const [idx, setIdx] = useStep(HISTORY.length)
  const { Art, ...h } = HISTORY[idx]
  return (
    <ConceptSlide
      label={t(`Drawing: ${h.name[0]}, ${h.year}`, `வரைபடம்: ${h.name[1]}, ${h.year}`)}
      land={false}
      phoneView={[860, 110, 700, 600]}
      text={
        <>
          <Steps story={STORY} now={2} />
          <Title>{t('Four hundred years of looking', 'நானூறு ஆண்டுகளின் பார்வை')}</Title>
          <Choices label={['Year', 'ஆண்டு']} options={HISTORY.map((q): Bi => [q.year, q.year])} value={idx} onPick={setIdx} />
          <div aria-live="polite" className="mt-6 max-w-[35rem] lg:min-h-[12rem]">
            <p className={BIG}>{t(...h.name)}</p>
            <p className={LEAD}>{t(...h.text)}</p>
          </div>
        </>
      }
    >
      <InkStar x={885} y={300} r={7} /><InkStar x={1530} y={210} r={6} /><InkStar x={1500} y={640} r={7} /><InkStar x={930} y={600} r={5} />
      <g transform="translate(1220 380) scale(1.35)"><Art /></g>
      <text x={1220} y={694} fontSize={64} fontWeight={800} textAnchor="middle" className="font-display" fill="var(--color-sun)">{h.year}</text>
    </ConceptSlide>
  )
}

const RAY = '#f2dc82'
function LensTube() {
  const { t } = useLang()
  const ys = [-70, -35, 0, 35, 70]
  return (
    <g transform="translate(1210 360)">
      <Cut d="M-250 -96H170V-52H270V52H170V96H-250Z" fill="#26304f" w={3.5} edge={5} />
      {ys.map((y) => <path key={y} d={`M-350 ${y}H-232L160 0L232 ${-y * 0.18}H345`} fill="none" stroke={RAY} strokeWidth={2} strokeLinejoin="round" opacity={0.9} />)}
      <Cut d="M-232 -98Q-200 0 -232 98Q-264 0 -232 -98Z" fill="#a9d3e6" w={3} edge={3} />
      <Cut d="M232 -42Q250 0 232 42Q214 0 232 -42Z" fill="#a9d3e6" w={3} edge={3} />
      <circle cx={160} r={6} fill={CHALK} />
      <g textAnchor="middle" fontSize={24} fontWeight={600} fill={CHALK}><text x={-225} y={146}>{t('Big lens', 'பெரிய வில்லை')}</text><text x={225} y={146}>{t('Eyepiece', 'கண்ணருகு வில்லை')}</text></g>
    </g>
  )
}
function MirrorTube() {
  const { t } = useLang()
  const ys = [-78, -44, 44, 78]
  return (
    <g transform="translate(1210 380)">
      <Cut d="M-210 -170H-150V-96H-210Z" fill="#7f838a" w={3.5} edge={5} />
      <Cut d="M-270 -100H270V100H-270Z" fill="#26304f" w={3.5} edge={5} />
      {/* In from the left, off the curved mirror, back to the flat one, and up to the eye */}
      {ys.map((y) => <path key={y} d={`M-350 ${y}H${231 + (y * y) / 485}L-180 ${y * 0.12}L-180 -126L${-180 + y * 0.16} -160V-225`} fill="none" stroke={RAY} strokeWidth={2} strokeLinejoin="round" opacity={0.9} />)}
      <Cut d="M250 -96Q212 0 250 96L264 96V-96Z" fill="#c3d2dd" w={3} edge={3} />
      <Cut d="M-202 -24L-156 22L-164 30L-210 -16Z" fill="#c3d2dd" w={3} edge={2} />
      <Cut d="M-214 -160Q-180 -174 -146 -160Q-180 -146 -214 -160Z" fill="#a9d3e6" w={3} edge={3} />
      <g fontSize={24} fontWeight={600} fill={CHALK}><text x={215} y={146} textAnchor="middle">{t('Curved mirror', 'வளைந்த ஆடி')}</text><text x={-180} y={146} textAnchor="middle">{t('Small flat mirror', 'சிறு சமதள ஆடி')}</text><text x={-128} y={-146}>{t('Eyepiece', 'கண்ணருகு வில்லை')}</text></g>
    </g>
  )
}
const KINDS: { name: Bi; text: Bi; more: Bi }[] = [
  { name: ['With a lens', 'வில்லை வகை'], text: ['A big lens bends the light to one point. A small lens at your eye spreads it out into a larger picture.', 'பெரிய வில்லை ஒளியை வளைத்து ஒரு புள்ளியில் குவிக்கிறது. கண்ணருகே உள்ள சிறு வில்லை அதைப் பெரிய படமாக்குகிறது.'], more: ['Good for the Moon and planets. But a very wide lens is heavy, and sags.', 'நிலாவுக்கும் கோள்களுக்கும் நல்லது. ஆனால் மிக அகலமான வில்லை கனமானது; தொய்ந்துவிடும்.'] },
  { name: ['With a mirror', 'ஆடி வகை'], text: ['A curved mirror bounces the light back. A small flat mirror turns it out to your eye.', 'வளைந்த ஆடி ஒளியைத் திருப்பி அனுப்புகிறது. சிறு சமதள ஆடி அதைக் கண்ணை நோக்கித் திருப்புகிறது.'], more: ['A mirror can be held up from behind, so it can be made very wide. All the largest telescopes use one.', 'ஆடியைப் பின்னாலிருந்து தாங்கலாம்; எனவே மிக அகலமாகச் செய்யலாம். மிகப் பெரிய தொலைநோக்கிகள் எல்லாம் இவ்வகையே.'] },
]

export function InsideSlide() {
  const { t } = useLang()
  const [idx, setIdx] = useStep(KINDS.length)
  const k = KINDS[idx]
  return (
    <ConceptSlide
      label={idx ? t('Drawing: light bouncing off a curved mirror to a small flat mirror and out to the eyepiece', 'வரைபடம்: வளைந்த ஆடியில் பட்டு, சிறு சமதள ஆடி வழியாகக் கண்ணருகு வில்லைக்குச் செல்லும் ஒளி') : t('Drawing: light bending through a big lens to a point and out through the eyepiece', 'வரைபடம்: பெரிய வில்லையால் ஒரு புள்ளியில் குவிந்து கண்ணருகு வில்லை வழியாக வெளிவரும் ஒளி')}
      land={false}
      phoneView={[850, 130, 730, 440]}
      text={
        <>
          <Steps story={STORY} now={3} />
          <Title>{t('A lens or a mirror?', 'வில்லையா, ஆடியா?')}</Title>
          <p className={LEAD}>{t('There are two ways to gather light to a point.', 'ஒளியை ஒரு புள்ளியில் குவிக்க இரு வழிகள் உள்ளன.')}</p>
          <Choices label={['Kind', 'வகை']} options={KINDS.map((q) => q.name)} value={idx} onPick={setIdx} />
          <div aria-live="polite" className="mt-6 max-w-[35rem] lg:min-h-[13rem]">
            <p className={BIG}>{t(...k.text)}</p>
            <p className={LEAD}>{t(...k.more)}</p>
          </div>
        </>
      }
    >
      {idx ? <MirrorTube /> : <LensTube />}
    </ConceptSlide>
  )
}

const TARGETS: { name: Bi; text: Bi }[] = [
  { name: ['Moon', 'நிலா'], text: ['Craters and mountains, best along the line between day and night.', 'பள்ளங்களும் மலைகளும் தெரியும்; பகலும் இரவும் சந்திக்கும் கோட்டருகே மிகத் தெளிவு.'] },
  { name: ['Jupiter', 'வியாழன்'], text: ['A small disc, with up to four moons in a line. Look again the next night: they have moved.', 'சிறு வட்டம்; ஒரே கோட்டில் நான்கு நிலவுகள் வரை. மறுநாள் பாருங்கள்: அவை இடம் மாறியிருக்கும்.'] },
  { name: ['Saturn', 'சனி'], text: ['The ring. Many people never forget the first time they see it.', 'அதன் வளையம். முதல்முறை பார்ப்பதைப் பலர் மறப்பதே இல்லை.'] },
]

export function ViewSlide() {
  const { t } = useLang()
  const [idx, setIdx] = useStep(TARGETS.length)
  const s = TARGETS[idx]
  const ring = (x: number, y: number, r: number) => <><circle cx={x} cy={y} r={r} fill="#04060d" stroke={PLATE_LINE} strokeWidth={1.6} /><circle cx={x} cy={y} r={r + 8} fill="none" stroke={PLATE_LINE} strokeWidth={1} opacity={0.4} /></>
  return (
    <ConceptSlide
      label={t(`Drawing: ${s.name[0]} as seen with the eye, and through a small telescope`, `வரைபடம்: கண்ணால் பார்க்கும் ${s.name[1]}; சிறு தொலைநோக்கியில் அதே காட்சி`)}
      land={false}
      phoneView={[850, 110, 730, 590]}
      text={
        <>
          <Steps story={STORY} now={4} />
          <Title>{t('What will you see?', 'உங்களுக்கு என்ன தெரியும்?')}</Title>
          <Choices label={['Look at', 'எதைப் பார்க்கலாம்']} options={TARGETS.map((q) => q.name)} value={idx} onPick={setIdx} />
          <p aria-live="polite" className={`mt-6 lg:min-h-[4lh] ${BIG}`}>{t(...s.text)}</p>
          <p className="mt-3 max-w-[35rem] rounded-xl border border-[#ff8a8a] px-4 py-3 text-lg font-semibold text-star">{t('Never point a telescope at the Sun. It can blind you in an instant.', 'தொலைநோக்கியைச் சூரியனை நோக்கி ஒருபோதும் திருப்பாதீர்கள். நொடியில் பார்வை பறிபோகும்.')}</p>
        </>
      }
      after={<p className="mt-4 text-sm text-dim">{t('Drawn larger than it looks. Real planets appear small.', 'பெரிதாக வரையப்பட்டுள்ளது. உண்மையில் கோள்கள் சிறிதாகத் தெரியும்.')}</p>}
    >
      {ring(965, 390, 92)}
      {ring(1320, 390, 226)}
      {idx === 0 && <><InkMoon x={965} y={390} r={22} /><InkMoon x={1320} y={390} r={168} />{[[1240, 300, 20], [1390, 470, 26], [1300, 500, 14], [1420, 350, 15], [1220, 420, 13], [1340, 270, 12]].map(([x, y, r], i) => <Cut key={x} d={blob(x, y, r, r * 0.9, i + 4, 0.06)} fill="#c9bfa6" w={1.6} bright />)}</>}
      {idx === 1 && <><circle cx={965} cy={390} r={5} fill="#ffe9c4" /><InkPlanet id="jupiter" x={1320} y={390} r={44} />{[-172, -96, 88, 186].map((d) => <circle key={d} cx={1320 + d} cy={390 + d * 0.06} r={5} fill={CHALK} />)}</>}
      {idx === 2 && <><circle cx={965} cy={390} r={4} fill="#ffe9c4" /><InkPlanet id="saturn" x={1320} y={390} r={58} /></>}
      <g textAnchor="middle" fontSize={26} fontWeight={700} fill={CHALK}><text x={965} y={534}>{t('With your eye', 'கண்ணால்')}</text><text x={1320} y={668}>{t('Small telescope', 'சிறு தொலைநோக்கியில்')}</text></g>
    </ConceptSlide>
  )
}

const HERE = SITES.filter((s) => s.name[0] !== 'Kolli Hills')

export function NearUsSlide() {
  const { t } = useLang()
  const [idx, setIdx] = useStep(HERE.length)
  const s = HERE[idx]
  return (
    <ConceptSlide
      label={t('Map of Tamil Nadu with four observatories', 'நான்கு வானாய்வகங்களுடன் தமிழ்நாட்டு வரைபடம்')}
      land={false}
      phoneView={[900, 20, 640, 760]}
      text={
        <>
          <Steps story={STORY} now={5} />
          <Title>{t('Great telescopes near us', 'நம் அருகில் உள்ள பெரும் தொலைநோக்கிகள்')}</Title>
          <Choices label={['Place', 'இடம்']} options={HERE.map((q) => q.name)} value={idx} onPick={setIdx} />
          <div aria-live="polite" className="mt-6 max-w-[35rem] lg:min-h-[17rem]">
            <p className={BIG}>{t(...s.name)} · {t(`since ${s.since}`, `${s.since} முதல்`)}</p>
            <p className={LEAD}>{t(...s.what)}</p>
            <p className={LEAD}>{t(...s.found)}</p>
          </div>
        </>
      }
    >
      <svg x={940} y={24} width={564} height={752} viewBox={VIEW.join(' ')} data-words="edge">
        <Land k="land" outline={COAST} hills={HILLS} />
        <path d={`M${px(79.14)} ${py(10.79) - 9}l9 9l-9 9l-9 -9Z`} fill="var(--color-tasc)" stroke="#17120d" strokeWidth={0} />
        <text x={px(79.14) + 16} y={py(10.79) + 32} fontSize={20} textAnchor="middle" fontWeight={700} fill="var(--color-tasc)">{t('Thanjavur', 'தஞ்சாவூர்')}</text>
        {HERE.map((q, i) => {
          const [on, x, y] = [i === idx, px(q.lon), py(q.lat)]
          return (
            <g key={q.name[0]} className="cursor-pointer" onClick={() => setIdx(i)}>
              <circle cx={x} cy={y} r={24} fill="transparent" />
              <Cut d={blob(x, y, on ? 12 : 9, on ? 12 : 9, 3)} bright fill={on ? '#ffb347' : '#f5f3e7'} edge={on ? 3 : 0} />
              <text x={x + (q.side === 'r' ? 22 : -22)} y={y + 6 + (q.dy ?? 0)} textAnchor={q.side === 'r' ? 'start' : 'end'} fontSize={21} fontWeight={on ? 700 : 500} fill={on ? 'var(--color-sun)' : 'var(--color-star)'}>{t(...q.name)}</text>
            </g>
          )
        })}
      </svg>
    </ConceptSlide>
  )
}
