import { useState } from 'react'
import { Callout, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import type { Item } from '../../components/lowpoly/items'
import { InkStage } from '../../components/ink/InkStage'
import { useLang } from '../../hooks/useLang'
import { RAD } from './lib'
import { TamilSlide } from './TamilSlide'

/**
 * The first three Moon sentences (Chandravakyas, attributed to Vararuci) in the katapayadi code.
 * In a joined consonant only the last one counts; the digits are then read from right to left.
 */
const LINES = [
  { words: 'gīrnaḥ śreyaḥ', parts: [['gī', 3], ['rnaḥ', 0], ['śre', 2], ['yaḥ', 1]], deg: 12, min: 3 },
  { words: 'dhenavaḥ śrīḥ', parts: [['dhe', 9], ['na', 0], ['vaḥ', 4], ['śrīḥ', 2]], deg: 24, min: 9 },
  { words: 'rudrastu namyaḥ', parts: [['ru', 2], ['dra', 2], ['stu', 6], ['na', 0], ['myaḥ', 1]], deg: 36, min: 22 },
] as const

const VIEW = [0, 36, 640, 260] as const

export function VakyaSlide() {
  const { t } = useLang()
  const [day, setDay] = useState(0)
  const [open, setOpen] = useState(false)
  const line = LINES[day]
  const angle = line.deg + line.min / 60
  // The Moon moves anticlockwise from the right-hand side.
  const moon = (deg: number, r = 210) => ({ x: 130 + Math.cos(deg * RAD) * r * 1.6, y: 268 - Math.sin(deg * RAD) * r * 1.6 })
  const m = moon(open ? angle : 0)
  const digits = [...line.parts].reverse().map((p) => p[1]).join('')

  const pick = (d: number) => {
    setDay(d)
    setOpen(false)
  }

  const items: Item[] = [
    { k: 'stars', color: '#565f8a', pts: Array.from({ length: 21 }, (_, i) => { const p = moon(i * 2); return [p.x, p.y, 3] as const }) },
    { k: 'rod', from: [130, 268], to: [moon(0, 224).x, 268], r: 1.5, color: '#464d75' },
    { k: 'rod', from: [130, 268], to: [m.x, m.y], r: 2.4, color: '#d9a65e', z: 4 },
    { k: 'earth', x: 130, y: 266, r: 27, z: 10 },
    { k: 'moon', x: m.x, y: m.y, r: 24, z: 10 },
  ]

  return (
    <TamilSlide
      title={t('The Moon, in a line of verse', 'ஒரு வாக்கியத்தில் நிலவின் இடம்')}
      lead={t('Before printed tables, almanac makers learned numbers as sentences. Every sound is a digit. Decode one to see where the Moon will be.', 'அச்சிட்ட அட்டவணைகள் வருமுன், பஞ்சாங்கக் கணிதர்கள் எண்களை வாக்கியங்களாக மனப்பாடம் செய்தனர். ஒவ்வோர் எழுத்தும் ஓர் எண். ஒன்றை அவிழ்த்து நிலா எங்கே இருக்கும் என்று பாருங்கள்.')}
      visual={
        <div className="space-y-3 rounded-2xl border border-space-700 bg-[#03040b] p-4">
          <div className="flex flex-wrap items-center gap-2">
            {LINES.map((l, i) => (
              <button key={l.words} type="button" aria-pressed={i === day} onClick={() => pick(i)} className={`rounded-full border px-4 py-1.5 text-base ${i === day ? 'border-sun bg-sun font-semibold text-space-950' : 'border-space-600 text-dim hover:text-star'}`}>
                {t(`Day ${i + 1}`, `நாள் ${i + 1}`)}
              </button>
            ))}
            <button type="button" onClick={() => setOpen(true)} disabled={open} className="ml-auto rounded-full bg-sun px-5 py-2 text-base font-semibold text-space-950 disabled:opacity-40">{t('Decode', 'அவிழ்க்கவும்')}</button>
          </div>
          <div className="flex flex-wrap items-stretch gap-2">
            {line.parts.map(([s, d], i) => (
              <div key={i} className="min-w-16 flex-1 rounded-xl border border-space-600 bg-space-900 px-2 py-1.5 text-center">
                <div className="font-display text-2xl font-bold text-star">{s}</div>
                <div className={`text-2xl font-bold tabular-nums ${open ? 'text-sun' : 'text-space-600'}`}>{open ? d : '?'}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <p className="text-lg text-dim" aria-live="polite">
              {open ? <>{t('Read right to left: ', 'வலமிருந்து இடமாகப் படிக்க: ')}<strong className="text-star tabular-nums">{digits}</strong> → <strong className="text-sun tabular-nums">{line.deg}° {String(line.min).padStart(2, '0')}′</strong></> : t('Each sound hides one digit', 'ஒவ்வோர் ஒலியிலும் ஓர் எண் ஒளிந்துள்ளது')}
            </p>
          </div>
          <InkStage viewBox={VIEW} label={t(`The Moon ${open ? line.deg : 0} degrees along its path`, `தன் பாதையில் ${open ? line.deg : 0} பாகையில் நிலா`)} items={items} className="w-full">
            {(flat) => (<>
            {flat && <path d={Array.from({ length: 41 }, (_, i) => moon(i)).map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('')} fill="none" stroke="#353a5a" strokeWidth={2} strokeDasharray="4 6" />}
            {flat && <line x1={130} y1={268} x2={moon(0, 224).x} y2={268} stroke="#353a5a" strokeWidth={2} />}
            {flat && <line x1={130} y1={268} x2={m.x} y2={m.y} stroke="var(--color-sun)" strokeWidth={2} />}
            {[0, 10, 20, 30].map((d) => {
              const p = moon(d, 240)
              return <text key={d} x={p.x} y={p.y + 5} fontSize={21} fill="var(--color-dim)" textAnchor="middle">{d}°</text>
            })}
            {flat && <circle cx={130} cy={268} r={14} fill="var(--color-earth)" />}
            <text x={130} y={226} fontSize={21} fill="var(--color-dim)" textAnchor="middle">{t('Earth', 'பூமி')}</text>
            {flat && <circle cx={m.x} cy={m.y} r={15} fill="#e8ecff" />}
            </>)}
          </InkStage>
        </div>
      }
      notesBeside
      panel={
        <>
          <Callout><span lang="sa">{line.words}</span></Callout>
          <Panel>
            <Stat label={t('The Moon has moved', 'நிலா நகர்ந்தது')} value={open ? `${line.deg}° ${String(line.min).padStart(2, '0')}′` : '…'} hint={t(`${day + 1} ${day ? 'days' : 'day'} after the cycle starts`, `சுழற்சி தொடங்கி ${day + 1} ${day ? 'நாட்களில்' : 'நாளில்'}`)} />
          </Panel>
          <Panel>
            <p>{t('Learn 248 sentences, one for each day, and the cycle begins again. The sentences are Sanskrit; the Vakyakarana, which used them, was written in Tamil country around 1282, probably in Kanchipuram.', 'நாளுக்கு ஒன்றாக 248 வாக்கியங்களைக் கற்றால் போதும்; பிறகு சுழற்சி மீண்டும் தொடங்கும். வாக்கியங்கள் வடமொழியில் உள்ளன; அவற்றைப் பயன்படுத்தும் வாக்கியகரணம் சுமார் 1282-இல் தமிழகத்தில், அநேகமாகக் காஞ்சிபுரத்தில், எழுதப்பட்டது.')}</p>
          </Panel>
          <BasicOnly>
            <Panel><p className="text-dim">{t('Make your own: turn a friend’s phone number into a silly sentence. Easier to remember?', 'நீங்களே முயலுங்கள்: நண்பரின் தொலைபேசி எண்ணை ஒரு வேடிக்கை வாக்கியமாக மாற்றுங்கள். நினைவில் வைப்பது எளிதா?')}</p></Panel>
          </BasicOnly>
          <Advanced title={t('Why 248?', 'ஏன் 248?')}>
            <p>{t('The Moon speeds up near Earth and slows down far away, repeating every 27.55 days. Nine of those cycles make 247.99 days, so its daily steps repeat almost exactly every 248 days.', 'நிலா பூமிக்கு அருகில் வேகமாகவும் தொலைவில் மெதுவாகவும் நகர்கிறது; இது 27.55 நாட்களுக்கு ஒருமுறை மீள்கிறது. இத்தகைய ஒன்பது சுழற்சிகள் 247.99 நாட்கள்; எனவே தினசரி நகர்வுகள் 248 நாட்களில் ஏறக்குறைய அப்படியே மீள்கின்றன.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
