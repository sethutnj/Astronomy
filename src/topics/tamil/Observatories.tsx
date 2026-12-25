import { useState } from 'react'
import { Callout, Panel } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import type { Item } from '../../components/lowpoly/items'
import { InkStage } from '../../components/ink/InkStage'
import { useLang } from '../../hooks/useLang'
import { COAST, HILLS, OUTLINE, px, py, SITES, VIEW } from './sites'
import { TamilSlide } from './TamilSlide'

export function ObservatoriesSlide() {
  const { t } = useLang()
  const [idx, setIdx] = useState(2)
  const s = SITES[idx]

  const items: Item[] = [
    { k: 'land', outline: COAST, hills: HILLS },
    { k: 'gem', x: px(79.14), y: py(10.79), r: 13, z: 40, color: '#cf7536' },
    ...SITES.map((q, i): Item => ({ k: 'ball', x: px(q.lon), y: py(q.lat), r: i === idx ? 12 : 10, z: 46, color: i === idx ? '#d9a65e' : '#f5f3e7', glow: true })),
  ]

  return (
    <TamilSlide
      title={t('Tamil Nadu’s windows on the sky', 'வானத்தை நோக்கும் தமிழ்நாட்டுச் சன்னல்கள்')}
      lead={t('Modern astronomy in India began here in 1786, and the hills still hold some of the country’s most important telescopes. Choose a place.', 'இந்தியாவின் நவீன வானியல் 1786-இல் இங்கேதான் தொடங்கியது; நாட்டின் முக்கியத் தொலைநோக்கிகள் சில இன்றும் இம்மலைகளில் உள்ளன. ஓர் இடத்தைத் தேர்ந்தெடுங்கள்.')}
      visual={
        <div className="flex flex-col items-center justify-evenly gap-3 rounded-2xl border border-space-700 bg-[#03040b] p-3 sm:flex-row">
          <InkStage viewBox={VIEW} label={t('Map of Tamil Nadu with five astronomy sites', 'ஐந்து வானியல் இடங்களுடன் தமிழ்நாட்டு வரைபடம்')} items={items} className="w-[20.4rem] max-w-full shrink-0">
            {(flat) => (<>
            {flat && <path d={`M${OUTLINE.map(([a, b]) => `${px(a).toFixed(0)} ${py(b).toFixed(0)}`).join('L')}Z`} fill="#181b33" stroke="#53597b" strokeWidth={2.5} strokeLinejoin="round" />}
            <g>
              {flat && <path d={`M${px(79.14)} ${py(10.79) - 9}l9 9-9 9-9-9z`} fill="var(--color-tasc)" />}
              <text x={px(79.14) + 16} y={py(10.79) + 32} fontSize={21} textAnchor="middle" fontWeight={700} fill="var(--color-tasc)">{t('Thanjavur', 'தஞ்சாவூர்')}</text>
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
          </InkStage>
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
