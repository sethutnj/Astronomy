import { useState } from 'react'
import { Segmented } from '../../components/Controls'
import { Callout, Panel } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import type { Item } from '../../components/lowpoly/items'
import { InkStage } from '../../components/ink/InkStage'
import { useLang } from '../../hooks/useLang'
import { RAD, type Bi } from './lib'
import { TamilSlide } from './TamilSlide'

type Mode = 'poem' | 'sky'
type Body = { name: Bi; word: string; meaning: Bi; color: string; poem: number; sky: number; note: Bi }

const SIGNS: Bi[] = [
  ['Aries', 'மேஷம்'], ['Taurus', 'ரிஷபம்'], ['Gemini', 'மிதுனம்'], ['Cancer', 'கடகம்'], ['Leo', 'சிம்மம்'], ['Virgo', 'கன்னி'],
  ['Libra', 'துலாம்'], ['Scorpio', 'விருச்சிகம்'], ['Sagittarius', 'தனுசு'], ['Capricorn', 'மகரம்'], ['Aquarius', 'கும்பம்'], ['Pisces', 'மீனம்'],
]

/**
 * `poem`: middle of the sign the verse names. `sky`: sidereal longitude at dawn on 17 June 634 (Julian),
 * computed from JPL's approximate planetary elements with today's Lahiri zero point; good to about a degree.
 */
const BODIES: Body[] = [
  { name: ['Venus', 'வெள்ளி'], word: 'உருகெழு வெள்ளி', meaning: ['radiant Venus', 'ஒளிமிக்க வெள்ளி'], color: '#e3d2a5', poem: 45, sky: 8.9 + 30, note: ['The poem: in the Bull. Calculated: Taurus.', 'பாடல்: ஏற்றில் (ரிஷபம்). கணக்கீடு: ரிஷபம்.'] },
  { name: ['Mars', 'செவ்வாய்'], word: 'படிமகன்', meaning: ['son of the Earth', 'நிலத்தின் மகன்'], color: '#d2805f', poem: 15, sky: 16, note: ['The poem: in the mountain goat. Calculated: Aries.', 'பாடல்: வருடையில் (மேஷம்). கணக்கீடு: மேஷம்.'] },
  { name: ['Mercury', 'புதன்'], word: 'புந்தி', meaning: ['the knowing one', 'அறிவுடையவன்'], color: '#b9b0a6', poem: 75, sky: 63.8, note: ['The poem: in Mithunam. Calculated: Gemini.', 'பாடல்: மிதுனத்தில். கணக்கீடு: மிதுனம்.'] },
  { name: ['Jupiter', 'வியாழன்'], word: 'அந்தணன்', meaning: ['the priest', 'அந்தணன்'], color: '#cb9e7f', poem: 345, sky: 338.3, note: ['The poem: just past Saturn’s two houses. Calculated: Pisces.', 'பாடல்: சனியின் இரு வீடுகளுக்கு அப்பால். கணக்கீடு: மீனம்.'] },
  { name: ['Saturn', 'சனி'], word: 'இறை யமன்', meaning: ['Lord Yaman', 'இறை யமன்'], color: '#ddcea8', poem: 270, sky: 255.6, note: ['The poem: where the Bow meets Capricorn. Calculated: the middle of Sagittarius, the Bow. Close, not exact.', 'பாடல்: வில்லின் கடை, மகரம். கணக்கீடு: தனுசின் நடுவில். நெருக்கம்; துல்லியம் அல்ல.'] },
  { name: ['Moon', 'நிலா'], word: 'பாம்பு ஒல்லை மதியம் மறைய', meaning: ['the serpent hides the Moon', 'பாம்பு மதியை மறைக்கிறது'], color: '#d7ddf7', poem: 262, sky: 262.6, note: ['The poem: an eclipse. Calculated: full Moon at dawn, just skimming the edge of Earth’s shadow. The poem gives no sign for it; we show the calculated one.', 'பாடல்: கிரகணம். கணக்கீடு: விடியலில் முழுநிலவு, பூமியின் நிழலின் விளிம்பை உரசிச் செல்கிறது. பாடல் நிலவின் ராசியைச் சொல்லவில்லை; கணக்கிட்ட இடமே காட்டப்படுகிறது.'] },
]

const PLANET_IDS = ['venus', 'mars', 'mercury', 'jupiter', 'saturn'] as const

// Aries at the top, signs running anticlockwise as on a sky map.
const pos = (lon: number, r: number) => ({ x: -Math.sin(lon * RAD) * r, y: -Math.cos(lon * RAD) * r })

const VIEW = [-203, -203, 406, 406] as const

export function ParipadalSlide() {
  const { t } = useLang()
  const [mode, setMode] = useState<Mode>('poem')
  const [idx, setIdx] = useState(0)
  const b = BODIES[idx]

  const items: Item[] = [
    ...SIGNS.map((_, i): Item => ({ k: 'wedge', r0: 122, r1: 200, a0: i * 30 + 0.5, a1: i * 30 + 29.5, color: i % 2 ? '#1d2452' : '#161b40' })),
    { k: 'disc', r: 119, color: '#0b0e24' },
    { k: 'earth', x: 0, y: 0, r: 20, z: 24 },
    ...(mode === 'sky' ? [{ k: 'sun', ...pos(82.4, 80), r: 17, z: 24 } as const] : []),
    ...BODIES.map((p, i): Item => {
      const c = pos(mode === 'poem' ? p.poem : p.sky, i === 4 ? 104 : 80)
      return i === 5 ? { k: 'moon', ...c, r: 11, z: 24 } : { k: 'planet', id: PLANET_IDS[i], ...c, r: i === 4 ? 7.5 : 11, z: 24 }
    }),
  ]

  return (
    <TamilSlide
      title={t('A river poem that hides a star map', 'ஆற்றுப் பாடலுக்குள் ஒரு வான வரைபடம்')}
      lead={t('Paripadal 11 opens with the places of the planets as the rains set in and the Vaigai floods. Compare its sky with one we calculated.', 'மழை தொடங்கி வையையில் வெள்ளம் வரும்போது கோள்கள் எங்கே இருந்தன என்று பரிபாடல் 11 தொடங்குகிறது. அதன் வானத்தை நாம் கணக்கிட்ட வானத்தோடு ஒப்பிடுங்கள்.')}
      visual={
        <div className="rounded-2xl border border-space-700 bg-[#03040b] p-4">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
          <InkStage viewBox={VIEW} label={t('Zodiac wheel with Earth at the centre and the planets in their signs', 'நடுவில் பூமி, ராசிகளில் கோள்கள் உள்ள ராசிச் சக்கரம்')} items={items} className="w-full min-w-0 sm:w-[72%]">
            {(flat) => (<>
            {flat && <circle r={200} fill="#0b0d1f" stroke="#353a5a" />}
            {flat && <circle r={122} fill="#070918" stroke="#353a5a" />}
            {SIGNS.map((s, i) => {
              const a = pos(i * 30, 40)
              const c = pos(i * 30, 200)
              const l = pos(i * 30 + 15, 161)
              return (
                <g key={s[0]}>
                  {flat && <line x1={a.x} y1={a.y} x2={c.x} y2={c.y} stroke="#353a5a" />}
                  <text x={l.x} y={l.y + 5} textAnchor="middle" fontSize={16} fill="var(--color-star)">{t(...s)}</text>
                </g>
              )
            })}
            {flat && <circle r={14} fill="var(--color-earth)" />}
            <text y={38} textAnchor="middle" fontSize={16} fill="var(--color-dim)">{t('Earth', 'பூமி')}</text>
            {mode === 'sky' && (
              <g>
                {flat && <circle cx={pos(82.4, 80).x} cy={pos(82.4, 80).y} r={13} fill="var(--color-sun)" />}
                <text x={pos(82.4, 80).x} y={pos(82.4, 80).y + 33} textAnchor="middle" fontSize={16} fill="var(--color-sun)">{t('Sun', 'சூரியன்')}</text>
              </g>
            )}
            {BODIES.map((p, i) => {
              const c = pos(mode === 'poem' ? p.poem : p.sky, i === 4 ? 104 : 80)
              return (
                <g key={p.name[0]} className="cursor-pointer" onClick={() => setIdx(i)}>
                  <circle cx={c.x} cy={c.y} r={22} fill="transparent" />
                  {i === idx && <circle cx={c.x} cy={c.y} r={17} fill="none" stroke="var(--color-tasc)" strokeWidth={3} />}
                  {flat && <circle cx={c.x} cy={c.y} r={9} fill={p.color} />}
                </g>
              )
            })}
            </>)}
          </InkStage>
          <div className="flex flex-wrap justify-center gap-2 sm:flex-1 sm:flex-col">
            {BODIES.map((p, i) => (
              <button key={p.name[0]} type="button" aria-pressed={i === idx} onClick={() => setIdx(i)} className={`flex items-center gap-2 rounded-full border px-4 py-1.5 text-base ${i === idx ? 'border-star bg-space-800 text-star' : 'border-space-600 text-dim hover:text-star'}`}>
                <span className="h-3.5 w-3.5 rounded-full border-[1.5px] border-star" style={{ background: p.color }} />
                {t(...p.name)}
              </button>
            ))}
          </div>
          </div>
        </div>
      }
      notesBeside
      panel={
        <>
          <Segmented
            label={t('Whose sky?', 'யாருடைய வானம்?')}
            value={mode}
            options={[
              { value: 'poem', label: t('In the poem', 'பாடலில்') },
              { value: 'sky', label: t('Calculated: 17 June 634', 'கணக்கீடு: 634 ஜூன் 17') },
            ]}
            onChange={setMode}
          />
          <Callout color={b.color}><span lang="ta">{b.word}</span>{t(`: ${b.meaning[0]}`, `: ${b.name[1]}`)}</Callout>
          <Panel><p className="text-lg">{t(...b.note)}</p></Panel>
          <Panel>
            <p>{t('L. D. Swamikannu Pillai matched the verse to 17 June 634. We tested every day from 300 BCE to 900 CE: only three years came close, and 634 fits best. Some scholars still read the lines differently.', 'எல். டி. சுவாமிக்கண்ணுப் பிள்ளை இதை 634 ஜூன் 17 என்று கணித்தார். கி.மு. 300 முதல் கி.பி. 900 வரை ஒவ்வொரு நாளையும் சோதித்தோம்: மூன்று ஆண்டுகள் மட்டுமே நெருங்கின; 634 சிறப்பாகப் பொருந்துகிறது. சில அறிஞர்கள் வேறு பொருள் கொள்கின்றனர்.')}</p>
          </Panel>
          <BasicOnly>
            <Panel><p className="text-dim">{t('The “serpent” is Rahu, an old name for what we now call Earth’s shadow in a lunar ', '“பாம்பு” என்பது ராகு: இன்று பூமியின் நிழல் என்று நாம் சொல்வதன் பழைய பெயர். இதுவே நிலவு ')}<Term id="eclipse">{t('eclipse', 'கிரகணம்')}</Term>.</p></Panel>
          </BasicOnly>
          <Advanced title={t('How sure is the match?', 'பொருத்தம் எவ்வளவு உறுதி?')}>
            <p>{t('We used approximate orbits and today’s Lahiri starting point for the zodiac. 634 still matches if that point moves by 3–4° either way; the rivals, 17 and 871 CE, come and go. The Moon passed about 0.9° from the centre of Earth’s shadow, so any eclipse was slight. The commentators’ reading of the signs is assumed.', 'தோராயச் சுற்றுப்பாதைகளையும் இன்றைய லாகிரி ராசித் தொடக்கப் புள்ளியையும் பயன்படுத்தினோம். அப்புள்ளி 3–4° நகர்ந்தாலும் 634 பொருந்துகிறது; கி.பி. 17, 871 பொருந்தாமல் போகின்றன. நிலா பூமி நிழலின் மையத்திலிருந்து சுமார் 0.9° தள்ளிச் சென்றது; எனவே கிரகணம் மிகச் சிறியதே. ராசிகளுக்கு உரையாசிரியர்களின் பொருளையே எடுத்துள்ளோம்.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
