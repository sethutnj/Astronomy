import { Cut, Line } from '../../components/ink/Ink'
import { rough } from '../../components/ink/shape'
import { useLang } from '../../hooks/useLang'
import { Choices } from '../concept/Choices'
import { ConceptSlide } from '../concept/ConceptSlide'
import { InkEclipse } from '../concept/InkEclipse'
import { Steps } from '../concept/Steps'
import { Title } from '../concept/Text'
import { useStep } from '../concept/useStep'
import type { Bi } from '../tamil/lib'

type Record3 = { place: Bi; when: Bi; kind: 'sun' | 'moon'; says: Bi; tells: Bi }

/**
 * Takkolam: Epigraphia Indica 19. Tiruchendurai: South Indian Inscriptions 3, no. 126 (the editor thinks the king is
 * probably Uttama Chola). Tiruvallam: South Indian Inscriptions 3, nos. 49 and 50; date worked out by Fleet and Kielhorn.
 */
const RECORDS: Record3[] = [
  {
    place: ['Takkolam', 'தக்கோலம்'], when: ['894 or 895', '894 அல்லது 895'], kind: 'sun',
    says: ['24th year of Aditya I. A silver vessel is given on the day of a solar eclipse.', 'முதலாம் ஆதித்தனின் 24-ஆம் ஆண்டு. சூரிய கிரகண நாளில் ஒரு வெள்ளிக்கெண்டி கொடை.'],
    tells: ['It helps fix when his reign began. We read this one next.', 'அவர் ஆட்சி எப்போது தொடங்கியது என்று அறிய உதவுகிறது. இதை அடுத்துப் படிப்போம்.'],
  },
  {
    place: ['Tiruchendurai', 'திருச்செந்துறை'], when: ['probably 972', '972 ஆக இருக்கலாம்'], kind: 'sun',
    says: ['A woman named Pudi Adittapidari built this temple, and gave land for a festival on the day of a solar eclipse.', 'பூதி ஆதித்தபிடாரி என்ற பெண் இக்கோயிலைக் கட்டி, சூரிய கிரகண நாள் விழாவுக்கு நிலம் கொடுத்தார்.'],
    tells: ['The king is probably Uttama Chola: his second year, 972, had two solar eclipses.', 'அரசர் உத்தம சோழனாக இருக்கலாம்: அவருடைய 2-ஆம் ஆண்டான 972-இல் இரு சூரிய கிரகணங்கள் நிகழ்ந்தன.'],
  },
  {
    place: ['Tiruvallam', 'திருவல்லம்'], when: ['26 September 991', '991 செப்டம்பர் 26'], kind: 'moon',
    says: ['7th year of Rajaraja I. The Moon is eclipsed at the equinox, on the full Moon of Aippasi, near the star Revati.', 'முதலாம் இராசராசனின் 7-ஆம் ஆண்டு. சம இரவு நாளில், ஐப்பசி முழுநிலவில், ரேவதி நாளில் சந்திர கிரகணம்.'],
    tells: ['Count back seven years, and his reign began in 984 or 985.', 'ஏழு ஆண்டுகள் பின்னோக்கி எண்ணினால், அவர் ஆட்சி தொடங்கிய ஆண்டு 984 அல்லது 985.'],
  },
]
const X = [945, 1175, 1405]

/** A carved slab with the eclipsed Sun or Moon on it, standing on (0, 0). */
function Slab({ kind, on }: { kind: 'sun' | 'moon'; on: boolean }) {
  return (
    <g>
      <Cut d={rough([[-88, 0], [-92, -250], [-70, -286], [0, -298], [66, -288], [90, -256], [88, 0]], true, kind === 'sun' ? 3 : 5, 3)} fill={on ? '#b9a98f' : '#6d7280'} w={3} line={on ? '#ffb347' : undefined} />
      {kind === 'sun'
        ? <InkEclipse x={0} y={-212} r={44} moon={{ x: 0.75, y: 0.55, k: 1.03 }} />
        : <Cut d="M-44 -212a44 44 0 1 0 88 0a44 44 0 1 0 -88 0Z" fill="#b9573c" w={2} bright />}
      {[-138, -112, -86, -60, -34].map((y, i) => <Line key={y} d={`M-64 ${y}q8 -12 14 0t14 0q3 8 10 0t16 -2M${8 + (i % 2) * 6} ${y}q9 -13 16 0t15 0q2 7 9 -2`} w={2} color={on ? 'var(--color-star)' : '#aab3c9'} />)}
    </g>
  )
}

export function ThreeSlide() {
  const { t } = useLang()
  const [idx, setIdx] = useStep(RECORDS.length)
  const now = RECORDS[idx]
  return (
    <ConceptSlide
      label={t('Drawing: three inscribed stones, two with an eclipsed Sun and one with an eclipsed Moon', 'வரைபடம்: மூன்று கல்வெட்டுகள்; இரண்டில் சூரிய கிரகணம், ஒன்றில் சந்திர கிரகணம்')}
      light={0.35}
      phoneView={[820, 270, 720, 440]}
      text={
        <>
          <Steps story="takkolam-eclipse" now={1} />
          <Title>{t('Chola stones that remember eclipses', 'கிரகணம் சொல்லும் கல்வெட்டுகள்')}</Title>
          <p className="mt-3 max-w-[36rem] text-lg leading-relaxed text-pretty lg:text-[1.2rem]">{t('Some gifts to temples were made on eclipse days. We can calculate when the eclipse happened, so the stone tells us the year.', 'கிரகண நாளில் கோயிலுக்குக் கொடை அளித்தனர். கிரகணத்தைக் கணக்கிட்டால் ஆண்டு தெரியும்.')}</p>
          <Choices label={['Inscriptions', 'கல்வெட்டுகள்']} options={RECORDS.map((r) => r.place)} value={idx} onPick={setIdx} />
          <div aria-live="polite" className="mt-5 max-w-[35rem] lg:min-h-[11rem]">
            <p className="text-lg leading-relaxed text-pretty lg:text-[1.2rem]">{t(...now.says)}</p>
            <p className="mt-3 font-display text-xl leading-relaxed font-bold text-pretty text-sun lg:text-[1.35rem]">{t(...now.tells)}</p>
          </div>
        </>
      }
      after={<p className="mt-3 text-sm text-dim">{t('Sources: Epigraphia Indica 19; South Indian Inscriptions 3; Indian Antiquary 23', 'ஆதாரம்: எபிகிராபியா இண்டிகா 19; தென்னிந்தியக் கல்வெட்டுகள் 3')}</p>}
    >
      {RECORDS.map((r, i) => (
        <g key={r.place[0]} className="cursor-pointer" onClick={() => setIdx(i)}>
          <g transform={`translate(${X[i]} 640) scale(${i === idx ? 1.06 : 0.9})`}><Slab kind={r.kind} on={i === idx} /></g>
          <g textAnchor="middle" stroke="#070a19" strokeWidth={6} paintOrder="stroke" fill={i === idx ? 'var(--color-sun)' : 'var(--color-star)'}>
            <text x={X[i]} y={682} fontSize={26} fontWeight={700}>{t(...r.place)}</text>
            <text x={X[i]} y={712} fontSize={21}>{t(...r.when)}</text>
          </g>
        </g>
      ))}
    </ConceptSlide>
  )
}
