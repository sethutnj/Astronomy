import { useState } from 'react'
import { PlayButton, Slider } from '../../components/Controls'
import { Cut, InkStone } from '../../components/ink/Ink'
import { useSlideNext } from '../../context/slide-keys'
import { useLang } from '../../hooks/useLang'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import { Ask } from '../concept/Ask'
import { ConceptSlide } from '../concept/ConceptSlide'
import { Evidence } from '../concept/Evidence'
import type { View } from '../concept/scene'
import { Steps } from '../concept/Steps'
import { Title } from '../concept/Text'
import { dayLabel, declination, RAD, type Bi } from '../tamil/lib'

const STORY = 'solstice-sunrise'
const LAT = 9.85 // Kalaiyarkovil

/** Degrees south of due east where the Sun rises on a day of the year. */
const southOfEast = (day: number) => Math.acos(Math.sin(declination(day) * RAD) / Math.cos(LAT * RAD)) / RAD - 90
const EAST_X = 1110
const xOf = (south: number) => EAST_X + south * 9.4
const calendarDay = (d: number) => ((d - 1) % 365) + 1

/** The three outer stones as seen from the centre stone, north on the left. Distances are as reported, in feet. */
const MARKERS: { x: number; h: number; feet: number; side: Bi; day: number }[] = [
  { x: xOf(southOfEast(172)), h: 78, feet: 126, side: ['North-east', 'வடகிழக்கு'], day: 172 },
  { x: EAST_X, h: 165, feet: 122, side: ['East', 'கிழக்கு'], day: 266 },
  { x: xOf(southOfEast(356)), h: 118, feet: 126, side: ['South-east', 'தென்கிழக்கு'], day: 356 },
]
const CENTRE = { x: EAST_X, y: 752 }
const STONE_Y = 652
const PHONE: View = [790, 330, 640, 470]

/** The low centre stone of red laterite and the three stones round it, with sight lines. `lit` is the stone in line with the Sun. */
function Layout({ lit = -1, onPick }: { lit?: number; onPick?: (i: number) => void }) {
  const { t } = useLang()
  return (
    <>
      <g stroke="#ffcf86" strokeDasharray="7 8" fill="none">
        {MARKERS.map((m, i) => <path key={m.x} d={`M${CENTRE.x} ${CENTRE.y - 22}L${i === 1 ? m.x : CENTRE.x + (m.x - CENTRE.x) * 0.68} ${i === 1 ? STONE_Y + 6 : 683}`} strokeWidth={i === lit ? 4 : 2} opacity={i === lit ? 1 : 0.4} />)}
      </g>
      {MARKERS.map((m, i) => (
        <g key={m.x} className={onPick && 'cursor-pointer'} onClick={onPick && (() => onPick(i))}>
          <InkStone x={m.x} y={STONE_Y} h={m.h} lit={i === lit} />
          <g textAnchor={i === 1 ? 'start' : 'middle'} fontSize={21} fontWeight={600} fill={i === lit ? 'var(--color-sun)' : 'var(--color-star)'} stroke="#0d0a16" strokeWidth={5} paintOrder="stroke">
            <text x={m.x + (i === 1 ? 62 : 0)} y={STONE_Y + (i === 1 ? -34 : 32)}>{t(...m.side)}</text>
            <text x={m.x + (i === 1 ? 62 : 0)} y={STONE_Y + (i === 1 ? -8 : 58)}>{t(`${m.feet} feet`, `${m.feet} அடி`)}</text>
          </g>
        </g>
      ))}
      <Cut d={`M${CENTRE.x - 62} ${CENTRE.y - 22}V${CENTRE.y + 8}A62 17 0 0 0 ${CENTRE.x + 62} ${CENTRE.y + 8}V${CENTRE.y - 22}Z`} fill="#8f4a35" w={3} edge={4} />
      <Cut d={`M${CENTRE.x - 62} ${CENTRE.y - 22}a62 17 0 1 0 124 0a62 17 0 1 0 -124 0Z`} fill="#bf7052" w={3} />
      <text x={CENTRE.x + 78} y={CENTRE.y + 6} fontSize={21} fontWeight={600} fill="var(--color-star)">{t('Centre stone', 'மையக்கல்')}</text>
    </>
  )
}

export function StoneSlide() {
  const { t } = useLang()
  const [picked, setPicked] = useState<number | null>(null)
  useSlideNext(() => {
    if (picked !== null) return false
    setPicked(1)
    return true
  })
  return (
    <ConceptSlide
      label={t('Drawing: a low round centre stone with three standing stones to the north-east, east and south-east, before sunrise', 'வரைபடம்: விடியலுக்கு முன், வட்டமான மையக்கல்லும் வடகிழக்கு, கிழக்கு, தென்கிழக்கில் மூன்று கற்களும்')}
      light={picked === null ? 0.35 : 0.85}
      sun={picked === null ? undefined : { x: EAST_X, up: 52 }}
      phoneView={PHONE}
      text={
        <>
          <Steps story={STORY} now={1} />
          <Title>{t('Three stones around one', 'ஒரு மையக்கல், மூன்று நெடுங்கற்கள்')}</Title>
          <p className="mt-3 text-lg leading-snug font-semibold text-star/85 lg:text-[1.2rem]">{t('Purisadai Udaippu, near Kalaiyarkovil', 'புரிசடைஉடைப்பு, காளையார்கோவில் அருகே')}</p>
          <Ask
            question={['Stand at the centre stone and look out. What do the three stones point to?', 'மையக்கல்லிலிருந்து பார்த்தால், மூன்று கற்களும் எதைக் காட்டுகின்றன?']}
            options={[['Stars', 'விண்மீன்கள்'], ['The sunrise', 'சூரிய உதயம்'], ['A path', 'ஒரு பாதை']]}
            answer={1}
            picked={picked}
            onPick={setPicked}
          />
          <p aria-live="polite" className="mt-4 max-w-[34rem] text-lg leading-relaxed text-pretty lg:min-h-[3lh] lg:text-[1.2rem]">{picked !== null && t('The study team says each stone marks where the Sun rises at a turning point of the year. Let us check it with the sky.', 'ஆண்டின் முக்கிய நாட்களில் சூரியன் உதிக்கும் திசையை ஒவ்வொரு கல்லும் குறிக்கிறது என்கிறது ஆய்வுக் குழு. வானத்தைக் கொண்டு சோதிப்போம்.')}</p>
        </>
      }
    >
      <Layout lit={picked === null ? -1 : 1} />
    </ConceptSlide>
  )
}

const FIRST = 172 // 21 June
const LAST = FIRST + 365

export function SkySlide() {
  const { lang, t } = useLang()
  const [day, setDay] = useState(FIRST)
  const [playing, setPlaying] = useState(false)
  // Six months in about twelve seconds
  usePlayLoop(playing, (dt) =>
    setDay((d) => {
      const next = d + dt * 15
      if (next < LAST) return next
      setPlaying(false)
      return LAST
    }),
  )
  const go = (d: number) => {
    setPlaying(false)
    setDay(d)
  }
  // The clicker visits the three stones in turn
  useSlideNext(() => {
    const next = MARKERS.find((m) => m.day > day + 0.5)
    if (!next) return false
    go(next.day)
    return true
  })
  const south = southOfEast(calendarDay(day))
  const hit = MARKERS.findIndex((m) => Math.abs(xOf(south) - m.x) < 6)
  const turn = Math.abs(day - 356) < 5
  const says: Bi = turn
    ? ['The furthest south. From here the Sun turns back.', 'இதுவே தெற்கின் கடைசி எல்லை. இங்கிருந்து சூரியன் திரும்புகிறது.']
    : hit === 0
      ? ['The furthest north: the Sun rises at the north-east stone.', 'வடக்கின் கடைசி எல்லை: வடகிழக்குக் கல்லின் திசையில் உதயம்.']
      : hit === 1
        ? ['Due east: the Sun rises behind the tall stone.', 'நேர் கிழக்கு: உயரமான நெடுங்கல்லுக்குப் பின்னால் உதயம்.']
        : day < 356
          ? ['Each sunrise is a little further south.', 'ஒவ்வொரு நாளும் உதயம் சற்றுத் தெற்கே நகர்கிறது.']
          : ['Each sunrise is a little further north.', 'ஒவ்வொரு நாளும் உதயம் சற்று வடக்கே நகர்கிறது.']
  return (
    <ConceptSlide
      label={t('Drawing: the sunrise moving along the horizon between the three stones through the year', 'வரைபடம்: ஆண்டு முழுவதும் மூன்று கற்களுக்கு இடையே தொடுவானத்தில் நகரும் சூரிய உதயம்')}
      light={0.85}
      sun={{ x: xOf(south), up: 52 }}
      phoneView={PHONE}
      text={
        <>
          <Steps story={STORY} now={2} />
          <Title>{t('The last day of the Sun’s journey south', 'சூரியனின் தெற்கு நோக்கிய நகர்வின் கடைசி நாள்')}</Title>
          <p className="mt-4 max-w-[34rem] font-display text-xl leading-relaxed font-bold text-pretty text-sun lg:min-h-[2lh] lg:text-[1.4rem]">{t(...says)}</p>
          <div className="mt-3 flex max-w-[34rem] items-end gap-4">
            <PlayButton playing={playing} onToggle={() => { if (!playing && day >= LAST) setDay(FIRST); setPlaying(!playing) }} />
            <div className="min-w-0 flex-1"><Slider label={t('Date', 'நாள்')} value={Math.round(day)} min={FIRST} max={LAST} onChange={go} display={dayLabel(calendarDay(Math.round(day)), lang)} accent="var(--color-sun)" /></div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t('Go to a date', 'நாளைத் தேர்ந்தெடு')}>
            {MARKERS.map((m) => {
              const on = Math.round(day) === m.day
              return <button key={m.day} type="button" aria-pressed={on} onClick={() => go(m.day)} className={`rounded-md border px-4 py-2 text-base font-semibold ${on ? 'border-sun bg-sun text-[#05060f]' : 'border-space-600 bg-space-950/50 text-star hover:border-star'}`}>{dayLabel(m.day, lang)}</button>
            })}
          </div>
        </>
      }
      after={<p className="mt-4 text-base text-dim">{t('Never look straight at the Sun.', 'சூரியனை நேரடியாகப் பார்க்காதீர்கள்.')}</p>}
    >
      <Layout lit={hit} onPick={(i) => go(MARKERS[i].day)} />
    </ConceptSlide>
  )
}

export function KnowSlide() {
  const { t } = useLang()
  return (
    <ConceptSlide
      label={t('Drawing: the December Sun rising in line with the south-east stone', 'வரைபடம்: தென்கிழக்குக் கல்லுக்கு நேராக உதிக்கும் டிசம்பர் சூரியன்')}
      light={0.85}
      sun={{ x: MARKERS[2].x, up: 52 }}
      phoneView={PHONE}
      text={
        <>
          <Steps story={STORY} now={3} />
          <Title>{t('The directions fit. The age is open.', 'திசை பொருந்துகிறது; வயது உறுதியாகவில்லை')}</Title>
          <Evidence
            known={[
              ['The team watched the Sun rise at the stones on 23 September and 22 December.', 'செப்டம்பர் 23, டிசம்பர் 22 ஆகிய நாட்களில், கற்களுக்கு நேராகச் சூரியன் உதித்ததைக் குழு கண்டது.'],
              ['They measured 23.5° between the stones. Our calculation of the sunrise gives about 24°.', 'கற்களுக்கு இடையே அவர்கள் அளந்த கோணம் 23.5°. உதயத்துக்கான எங்கள் கணக்கீடு சுமார் 24°.'],
            ]}
            open={[
              ['How old it is. “5,000 years” comes from comparing it with stones in other countries.', 'அதன் வயது. “5,000 ஆண்டுகள்” என்பது பிற நாட்டுக் கற்களோடு ஒப்பிட்ட மதிப்பீடு.'],
              ['The team asks for a full archaeological study.', 'முறையான தொல்லியல் ஆய்வு தேவை என்கிறது குழு.'],
            ]}
          />
        </>
      }
      after={<p className="mt-4 text-sm text-dim">{t('Source: Dinamalar and Dinakaran, 25 December 2023', 'ஆதாரம்: தினமலர், தினகரன், 25.12.2023')}</p>}
    >
      <Layout lit={2} />
    </ConceptSlide>
  )
}
