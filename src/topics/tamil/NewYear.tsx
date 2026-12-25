import { useState } from 'react'
import { Slider } from '../../components/Controls'
import { Callout, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import type { Item } from '../../components/lowpoly/items'
import { InkStage } from '../../components/ink/InkStage'
import { useLang } from '../../hooks/useLang'
import { dayLabel } from './lib'
import { TamilSlide } from './TamilSlide'

/**
 * The almanacs' year (365.2588 days) is longer than the civil calendar's (365.2425),
 * so Chittirai 1 slips one day later about every 61.5 years.
 */
const YEARS_PER_DAY = 1 / (365.25876 - 365.2425)
const APRIL_14 = 104
const EQUINOX = 79 // 20 March
const newYearDay = (year: number) => APRIL_14 + (year - 2026) / YEARS_PER_DAY

/** The 60 year names, from Prabhava (1987–88). */
const NAMES_TA = 'பிரபவ விபவ சுக்கில பிரமோதூத பிரசோற்பத்தி ஆங்கிரச ஸ்ரீமுக பவ யுவ தாது ஈஸ்வர வெகுதானிய பிரமாதி விக்கிரம விஷு சித்திரபானு சுபானு தாரண பார்த்திப விய சர்வசித்து சர்வதாரி விரோதி விக்ருதி கர நந்தன விஜய ஜய மன்மத துன்முகி ஹேவிளம்பி விளம்பி விகாரி சார்வரி பிலவ சுபகிருது சோபகிருது குரோதி விசுவாவசு பராபவ பிலவங்க கீலக சௌமிய சாதாரண விரோதகிருது பரிதாபி பிரமாதீச ஆனந்த ராட்சச நள பிங்கள காளயுக்தி சித்தார்த்தி ரௌத்திரி துன்மதி துந்துபி ருத்ரோத்காரி ரக்தாட்சி குரோதன அட்சய'.split(' ')
const NAMES_EN = 'Prabhava Vibhava Sukkila Pramodoota Prasorpaththi Aangirasa Srimuka Bhava Yuva Thaathu Eesvara Vehudhanya Pramathi Vikrama Vishu Chitrabhanu Subhanu Dharana Parthiba Viya Sarvajith Sarvadhari Virodhi Vikruthi Kara Nandhana Vijaya Jaya Manmatha Dhunmuki Hevilambi Vilambi Vikari Sarvari Plava Subakrith Sobakrith Krodhi Visuvaasuva Parabhaava Plavanga Keelaka Saumya Sadharana Virodhikrithu Paridhaabi Pramaadhisa Aanandha Rakshasa Nala Pingala Kalayukthi Siddharthi Raudhri Dhunmathi Dhundubhi Rudhrodhgaari Raktakshi Krodhana Akshaya'.split(' ')

const x = (day: number) => 40 + ((day - 66) / (118 - 66)) * 560
const TICKS = [69, 79, 90, 100, 110]

const VIEW = [0, 14, 640, 254] as const

export function NewYearSlide() {
  const { lang, t } = useLang()
  const [year, setYear] = useState(2026)
  const day = newYearDay(year)
  const gap = Math.round(day - EQUINOX)
  const n = (((year - 1987) % 60) + 60) % 60

  const items: Item[] = [
    { k: 'rod', from: [24, 148], to: [616, 148], r: 5, color: '#4a5499', z: -30 },
    { k: 'box', x: Math.min(x(EQUINOX), x(day)), y: 137, w: Math.abs(x(day) - x(EQUINOX)), h: 22, color: '#b98d4e', z: -28 },
    { k: 'earth', x: x(EQUINOX), y: 148, r: 21 },
    { k: 'sun', x: x(day), y: 148, r: 25, z: 26 },
  ]

  return (
    <TamilSlide
      title={t('Why is Tamil New Year in April?', 'தமிழ்ப் புத்தாண்டு ஏன் ஏப்ரலில்?')}
      lead={t('Chittirai 1 is the day the Sun enters Mesham, measured against the stars. The seasons follow the equinox instead. Slide back through time and watch the two dates meet.', 'விண்மீன்களை வைத்து அளக்கும்போது, சூரியன் மேஷத்தில் நுழையும் நாளே சித்திரை 1. ஆனால் பருவங்கள் சம இரவு நாளைப் பின்பற்றுகின்றன. காலத்தில் பின்னே சென்று இரண்டும் சந்திப்பதைப் பாருங்கள்.')}
      visual={
        <div className="space-y-4 rounded-2xl border border-space-700 bg-[#03040b] p-4">
          <InkStage viewBox={VIEW} label={t(`In the year ${year}, Tamil New Year falls ${gap} days after the equinox`, `${year}-இல் தமிழ்ப் புத்தாண்டு சம இரவு நாளுக்கு ${gap} நாட்களுக்குப் பின்`)} items={items} className="w-full">
            {(flat) => (<>
            {flat && <rect x={Math.min(x(EQUINOX), x(day))} y={112} width={Math.abs(x(day) - x(EQUINOX))} height={36} fill="var(--color-sun)" opacity={0.22} />}
            {flat && <line x1={30} y1={148} x2={610} y2={148} stroke="#53597b" strokeWidth={3} />}
            {TICKS.map((d) => (
              <g key={d}>
                <line x1={x(d)} y1={148} x2={x(d)} y2={158} stroke="#53597b" strokeWidth={2} />
                <text x={x(d)} y={189} fontSize={18} fill="var(--color-dim)" textAnchor="middle">{dayLabel(d, lang)}</text>
              </g>
            ))}
            <line x1={x(EQUINOX)} y1={196} x2={x(EQUINOX)} y2={212} stroke="var(--color-earth)" strokeWidth={3} />
            {flat && <circle cx={x(EQUINOX)} cy={148} r={8} fill="var(--color-earth)" />}
            <text x={x(EQUINOX)} y={234} fontSize={21} fontWeight={700} fill="var(--color-earth)" textAnchor="middle">{t('Equinox', 'சம இரவு நாள்')}</text>
            <text x={x(EQUINOX)} y={259} fontSize={19} fill="var(--color-dim)" textAnchor="middle">{t('day = night', 'பகல் = இரவு')}</text>
            <line x1={x(day)} y1={118} x2={x(day)} y2={72} stroke="var(--color-sun)" strokeWidth={3} />
            {flat && <circle cx={x(day)} cy={148} r={11} fill="var(--color-sun)" />}
            <text x={x(day)} y={36} fontSize={22} fontWeight={700} fill="var(--color-sun)" textAnchor="middle">{t('Chittirai 1', 'சித்திரை 1')}</text>
            <text x={x(day)} y={62} fontSize={20} fill="var(--color-star)" textAnchor="middle">{dayLabel(day, lang)}</text>
            </>)}
          </InkStage>
          <Slider label={t('Year', 'ஆண்டு')} value={year} min={400} max={2600} step={1} onChange={setYear} display={String(year)} accent="var(--color-sun)" />
          <div className="flex flex-wrap gap-2">
            {[500, 1000, 2026, 2600].map((y) => (
              <button key={y} type="button" onClick={() => setYear(y)} className={`rounded-full border px-4 py-1.5 text-sm tabular-nums ${y === year ? 'border-sun text-star' : 'border-space-600 text-dim hover:text-star'}`}>{y}</button>
            ))}
          </div>
        </div>
      }
      notesBeside
      panel={
        <>
          <Callout>{Math.abs(gap) <= 1 ? t('They meet: New Year on the equinox', 'இரண்டும் சந்திக்கின்றன: சம இரவு நாளில் புத்தாண்டு') : t(`New Year is ${Math.abs(gap)} days ${gap > 0 ? 'after' : 'before'} the equinox`, `சம இரவு நாளுக்கு ${Math.abs(gap)} நாட்கள் ${gap > 0 ? 'பின்' : 'முன்'} புத்தாண்டு`)}</Callout>
          <Panel>
            <Stat label={t(`Year name from April ${year}`, `${year} சித்திரை முதல் ஆண்டுப் பெயர்`)} value={t(NAMES_EN[n], NAMES_TA[n])} hint={t(`Number ${n + 1} of 60; the names come round again every 60 years`, `60-இல் ${n + 1}-ஆவது; 60 ஆண்டுகளுக்கு ஒருமுறை பெயர்கள் மீள்கின்றன`)} />
          </Panel>
          <Panel>
            <p>{t('Earth wobbles like a slow spinning top, so the equinox slides backwards through the stars. New Year moves about a day every 60 years or so.', 'பூமி மெதுவாகத் தள்ளாடும் பம்பரம் போன்றது; எனவே சம இரவுப் புள்ளி விண்மீன்களிடையே பின்னோக்கி நகர்கிறது. புத்தாண்டு சுமார் 60 ஆண்டுகளுக்கு ஒரு நாள் நகர்கிறது.')}</p>
          </Panel>
          <BasicOnly>
            <Panel><p className="text-dim">{t('Find the name of the year you were born in. When will you live through it again?', 'நீங்கள் பிறந்த ஆண்டின் பெயரைக் கண்டுபிடியுங்கள். அது மீண்டும் எப்போது வரும்?')}</p></Panel>
          </BasicOnly>
          <Advanced title={t('Sixty years and two planets', 'அறுபது ஆண்டும் இரு கோள்களும்')}>
            <p>{t('Jupiter circles the Sun in 11.9 years and Saturn in 29.5, so in about 60 years both are nearly back: five Jupiter rounds, two Saturn rounds. The true star year is 365.2564 days; the almanacs’ traditional value is 3.4 minutes longer, which adds a little to the drift.', 'வியாழன் 11.9 ஆண்டுகளிலும் சனி 29.5 ஆண்டுகளிலும் சூரியனைச் சுற்றுகின்றன; சுமார் 60 ஆண்டுகளில் இரண்டும் ஏறக்குறைய அதே இடத்துக்குத் திரும்புகின்றன: வியாழன் ஐந்து சுற்று, சனி இரண்டு. உண்மையான விண்மீன் ஆண்டு 365.2564 நாட்கள்; பஞ்சாங்கங்களின் மரபு அளவு 3.4 நிமிடம் அதிகம்; அதுவும் நகர்வைச் சற்றுக் கூட்டுகிறது.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
