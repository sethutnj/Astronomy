import { useState } from 'react'
import { Slider } from '../../components/Controls'
import { useSlideNext } from '../../context/slide-keys'
import { useLang } from '../../hooks/useLang'
import { Ask } from '../concept/Ask'
import { DawnSlide } from '../concept/DawnScene'
import { Evidence } from '../concept/Evidence'
import { Steps } from '../concept/Steps'
import { Title } from '../concept/Text'
import { Vimana } from '../concept/Vimana'
import type { Bi } from '../tamil/lib'
import { FIRST, GREATEST, LAST, moonAt, OTHER } from './art'

const STORY = 'takkolam-eclipse'

type Part = 'who' | 'what' | 'whom' | 'reign' | 'when'

/** The inscription line by line, as carved. Each piece is tagged with the question it answers. */
const LINES: [text: string, part?: Part][][] = [
  [['ஸ்வஸ்திஸ்ரீ '], ['கோவிராசகே', 'reign']],
  [['சரி பன்மற்க்கு யாண்டு', 'reign']],
  [['இருபத்து நாலாவது ', 'reign'], ['ஆ', 'when']],
  [['னித்தலைப்பிறையால்', 'when']],
  [['தீண்டின (ஸூர்யக்³ரஹணத்)', 'when']],
  [['தி நான்று ', 'when'], ['திருவூறல் மாதேவ', 'whom']],
  [['ர்க்கு ', 'whom'], ['மாரமரையர் மகனார்', 'who']],
  [['பிரிதிபதியார் ', 'who'], ['குடுத்த '], ['வெ', 'what']],
  [['ள்ளிக்கெண்டி நிரை முன்நூ', 'what']],
  [['ற்று ஒருபத்தேழு கழஞ்சு', 'what']],
  [['இது பன்மாஹேச்வரர் ரக்ஷை']],
]

const ASKS: { part: Part; ask: Bi; answer: Bi }[] = [
  { part: 'who', ask: ['Who gave?', 'யார்?'], answer: ['Pirithipathiyar, son of Maramaraiyar.', 'மாரமரையர் மகனார் பிரிதிபதியார்.'] },
  { part: 'what', ask: ['What?', 'என்ன?'], answer: ['A silver water-vessel with a spout, weighing 317 kalanju.', '317 கழஞ்சு எடையுள்ள வெள்ளிக்கெண்டி.'] },
  { part: 'whom', ask: ['To whom?', 'யாருக்கு?'], answer: ['To Mahadeva of Tiruvural, the temple at Takkolam.', 'தக்கோலத்தில் உள்ள திருவூறல் மாதேவர்க்கு.'] },
  { part: 'reign', ask: ['In whose reign?', 'யாருடைய ஆட்சியில்?'], answer: ['In the 24th year of Rajakesarivarman, identified as the Chola king Aditya I.', 'இராசகேசரிவர்மனின் 24-ஆம் ஆண்டில். இவர் முதலாம் ஆதித்த சோழன் என அடையாளம் காணப்படுகிறார்.'] },
  { part: 'when', ask: ['When?', 'எப்போது?'], answer: ['On the day of a solar eclipse, at the new Moon in the month of Aani.', 'ஆனி மாதத் தலைப்பிறையில், சூரிய கிரகண நாளன்று.'] },
]

export function InscriptionSlide() {
  const { t } = useLang()
  const [idx, setIdx] = useState(0)
  // The clicker asks the five questions in turn before the slide moves on
  useSlideNext(() => {
    if (idx >= ASKS.length - 1) return false
    setIdx(idx + 1)
    return true
  })
  const now = ASKS[idx]
  return (
    <DawnSlide
      label={t('Drawing: a stone slab carved with the eleven lines of the Tamil inscription', 'வரைபடம்: பதினொரு வரிக் கல்வெட்டு பொறித்த கற்பலகை')}
      light={0.5}
      phoneView={[850, 70, 570, 700]}
      text={
        <>
          <Steps story={STORY} now={1} />
          <Title>{t('What does the inscription say?', 'கல்வெட்டு என்ன சொல்கிறது?')}</Title>
          <p className="mt-3 max-w-[36rem] text-lg leading-relaxed text-pretty lg:text-[1.2rem]">{t('Takkolam temple. The inscription records a gift.', 'தக்கோலம் கோயில் கல்வெட்டு. இதன் முக்கியச் செய்தி ஒரு கொடை.')}</p>
          <div className="mt-5 flex max-w-[34rem] flex-wrap gap-2" role="group" aria-label={t('Questions', 'கேள்விகள்')}>
            {ASKS.map((a, i) => (
              <button key={a.part} type="button" aria-pressed={i === idx} onClick={() => setIdx(i)} className={`rounded-full border px-4 py-2 text-base font-semibold ${i === idx ? 'border-sun bg-sun text-[#05060f]' : 'border-space-600 bg-space-950/50 text-star hover:border-star'}`}>{t(...a.ask)}</button>
            ))}
          </div>
          <p aria-live="polite" className="mt-5 max-w-[34rem] font-display text-xl leading-relaxed font-bold text-pretty text-sun lg:min-h-[3lh] lg:text-[1.5rem]">{t(...now.answer)}</p>
        </>
      }
    >
      <path d="M884 742L878 420L890 118L930 92L1180 84L1352 96L1386 130L1392 460L1382 744Z" fill="#2a2432" stroke="#8d7a80" strokeWidth={3} strokeLinejoin="round" />
      <path d="M884 742L878 420L890 118L930 92L1180 84L1352 96L1386 130L1392 460L1382 744Z" fill="url(#dawn-stone)" opacity={0.2} />
      <g fontSize={34} fontWeight={600} lang="ta">
        {LINES.map((line, i) => (
          <text key={i} x={926} y={158 + i * 54} xmlSpace="preserve">
            {line.map(([text, part]) => (
              <tspan key={text} fill={part === now.part ? '#ffc45c' : '#cfc5c8'} fillOpacity={part === now.part ? 1 : 0.85}>{text}</tspan>
            ))}
          </text>
        ))}
      </g>
    </DawnSlide>
  )
}

export function EclipseSlide() {
  const { t } = useLang()
  const [picked, setPicked] = useState<number | null>(null)
  const [minute, setMinute] = useState(FIRST)
  const pick = (i: number) => {
    setPicked(i)
    setMinute(GREATEST)
  }
  useSlideNext(() => {
    if (picked !== null) return false
    pick(2)
    return true
  })
  const { moon, covered } = moonAt(minute)
  const clock = `${Math.floor(minute / 60) - 12}:${String(minute % 60).padStart(2, '0')}`
  const percent = Math.round(covered * 100)
  const gone = (minute - FIRST) / (LAST - FIRST)
  return (
    <DawnSlide
      label={t(`Drawing: the evening Sun with ${percent}% of its width covered by the Moon`, `வரைபடம்: விட்டத்தில் ${percent}% மறைக்கப்பட்ட மாலைச் சூரியன்`)}
      light={0.95 - gone * 0.25}
      sun={{ x: 1140, up: 300 - gone * 90, r: 160, moon }}
      phoneView={[860, 90, 560, 620]}
      text={
        <>
          <Steps story={STORY} now={2} />
          <Title>{t('The Sun they saw that day', 'அன்று அவர்கள் பார்த்த சூரியன்')}</Title>
          <p className="mt-3 text-lg leading-snug font-semibold text-star/85 lg:text-[1.2rem]">{t('Takkolam, evening of 7 June 894', 'தக்கோலம், கி.பி. 894 ஜூன் 7, மாலை')}</p>
          <Ask
            question={['How much of the Sun was covered?', 'சூரியன் எவ்வளவு மறைந்தது?']}
            options={[['All of it', 'முழுவதும்'], ['Half', 'பாதி'], ['A small part', 'சிறு பகுதி']]}
            answer={2}
            picked={picked}
            onPick={pick}
          />
          {/* Its place is kept while the class votes, so nothing moves when the answer comes */}
          <div className={`mt-5 max-w-[34rem] ${picked === null ? 'invisible' : ''}`}>
            <p className="mb-3 font-display text-2xl font-bold text-star tabular-nums">{percent === 0 ? t('Not covered', 'மறைப்பு இல்லை') : t(`${percent}% of its width covered`, `விட்டத்தில் ${percent}% மறைப்பு`)}</p>
            <Slider label={t('Local time, approximate', 'உள்ளூர் நேரம் (சுமார்)')} value={minute} min={FIRST} max={LAST} onChange={setMinute} display={t(`${clock} PM`, `மாலை ${clock}`)} accent="var(--color-sun)" />
          </div>
        </>
      }
      after={<p className="mt-4 text-base text-dim">{t('The Sun is drawn enlarged. Never look straight at the Sun.', 'சூரியன் பெரிதாக்கிக் காட்டப்பட்டுள்ளது. சூரியனை நேரடியாகப் பார்க்காதீர்கள்.')}</p>}
    >
      <Vimana x={1330} y={618} h={120} />
    </DawnSlide>
  )
}

/** One of the two possible eclipses, at its greatest. */
function Candidate({ x, id, moon, date, note }: { x: number; id: string; moon: { x: number; y: number; k: number }; date: string; note: string }) {
  const r = 88
  return (
    <g>
      <mask id={id}><circle cx={x} cy={330} r={r + 2} fill="#fff" /><circle cx={x + moon.x * r} cy={330 - moon.y * r} r={moon.k * r} fill="#000" /></mask>
      <circle cx={x} cy={330} r={210} fill="url(#dawn-glow)" opacity={0.6} />
      <circle cx={x} cy={330} r={r} fill="url(#dawn-disc)" mask={`url(#${id})`} />
      <g textAnchor="middle" fill="var(--color-star)" stroke="#0d0a16" strokeWidth={5} paintOrder="stroke">
        <text x={x} y={474} fontSize={27} fontWeight={700}>{date}</text>
        <text x={x} y={508} fontSize={21}>{note}</text>
      </g>
    </g>
  )
}

export function KnowSlide() {
  const { t } = useLang()
  return (
    <DawnSlide
      label={t('Drawing: the two possible eclipses side by side, 18% covered in 894 and 39% covered in 895', 'வரைபடம்: சாத்தியமான இரு கிரகணங்கள்: 894-இல் 18%, 895-இல் 39% மறைப்பு')}
      light={0.7}
      phoneView={[850, 200, 580, 440]}
      text={
        <>
          <Steps story={STORY} now={3} />
          <Title>{t('One inscription, two possible dates', 'ஒரு கல்வெட்டு, இரு நாட்கள்')}</Title>
          <Evidence
            known={[
              ['Both eclipses could be seen from Takkolam. Today we can calculate how they looked.', 'இரு கிரகணங்களும் தக்கோலத்தில் தெரிந்தன. அவற்றின் தோற்றத்தை இன்று கணக்கிட முடிகிறது.'],
              ['Scholars matched the month of Aani, the 24th year and an eclipse, and found two likely dates.', 'ஆனி மாதம், 24-ஆம் ஆட்சியாண்டு, கிரகணம்: மூன்றும் பொருந்தும் இரு நாட்களை ஆய்வாளர்கள் கண்டனர்.'],
            ]}
            open={[['Which of the two it was: 7 June 894 or 28 May 895.', 'இரண்டில் எது என்பது: 894 ஜூன் 7 அல்லது 895 மே 28.']]}
          />
          <p className="mt-5 max-w-[36rem] text-lg leading-relaxed font-semibold text-pretty lg:mt-4 lg:text-[1.1rem] lg:leading-[1.5]">{t('If inscriptions teach us history, science and technology are the eyes that let us see it.', 'கல்வெட்டுத் தரவுகள் நமக்கு வரலாற்றைக் கற்பிக்கின்றன என்றால், அறிவியலும் தொழில்நுட்பமும் அவ்வரலாற்றை நாம் காண்பதற்கான கண்.')}</p>
        </>
      }
      after={<p className="mt-3 text-sm text-dim">{t('Dates: Epigraphia Indica, volume 19. Eclipse views: our calculation.', 'நாட்கள்: எபிகிராபியா இண்டிகா, தொகுதி 19. கிரகணத் தோற்றம்: எங்கள் கணக்கீடு.')}</p>}
    >
      <Candidate x={1005} id="eclipse-894" moon={moonAt(GREATEST).moon} date={t('7 June 894', '894 ஜூன் 7')} note={t('evening, 18%', 'மாலை, 18%')} />
      <Candidate x={1270} id="eclipse-895" moon={OTHER} date={t('28 May 895', '895 மே 28')} note={t('morning, 39%', 'காலை, 39%')} />
      <Vimana x={1130} y={640} h={105} />
    </DawnSlide>
  )
}
