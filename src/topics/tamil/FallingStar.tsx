import { useState } from 'react'
import { PlayButton, Slider } from '../../components/Controls'
import { Callout, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import type { Item } from '../../components/lowpoly/items'
import { InkStage } from '../../components/ink/InkStage'
import { useLang } from '../../hooks/useLang'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import { RAD, type Bi } from './lib'
import { TamilSlide } from './TamilSlide'

/** Hours after sunset when the poem's star fell, from the star positions it gives (Venkateswaran & Kapoor 2026). */
const FALL = 6.5
const GROUND = 300

/** Three star groups in the poem's sky: hour angle at the moment of the fall. */
const GROUPS: { name: Bi; ha: number; stars: [number, number][] }[] = [
  { name: ['Moolam', 'மூலம்'], ha: -80, stars: [[-16, 0], [-6, 9], [6, 11], [15, 4], [18, -7]] },
  { name: ['Uttiram', 'உத்திரம்'], ha: 0, stars: [[-8, -4], [9, 5]] },
  { name: ['Mirugasirisham', 'மிருகசீரிடம்'], ha: 80, stars: [[-6, 5], [5, 5], [0, -6]] },
]

const place = (ha: number, r = 1) => ({ x: 320 + Math.sin(ha * RAD) * 270 * r, y: GROUND - Math.cos(ha * RAD) * 215 * r })

const STARS = Array.from({ length: 90 }, (_, i) => ({ ha: ((i * 137.5) % 360) - 180, r: 0.2 + ((i * i * 0.7549) % 1) * 1.15, s: 0.7 + ((i * 7) % 5) * 0.28 }))

const VIEW = [0, 30, 640, 312] as const

export function FallingStarSlide() {
  const { t } = useLang()
  const [hour, setHour] = useState(4)
  const [playing, setPlaying] = useState(false)
  usePlayLoop(playing, (dt) =>
    setHour((h) => {
      // Slow down around the fall so the class can see it.
      const next = h + dt * (Math.abs(h - FALL) < 0.35 ? 0.16 : 0.9)
      if (next >= 9) {
        setPlaying(false)
        return 9
      }
      return next
    }),
  )
  const turn = (hour - FALL) * 15
  const f = (hour - FALL) / 0.3 // 0 to 1 while the fireball crosses the sky
  const falling = f >= 0 && f <= 1
  const trail = f < 0 ? 0 : falling ? 1 : Math.max(0, 1 - (hour - FALL - 0.3) / 1)
  const head = { x: 400 - Math.min(f, 1) * 235, y: 70 + Math.min(f, 1) * 130 }

  const items: Item[] = [
    { k: 'stars', z: -300, color: '#dfe5ff', pts: STARS.map((s) => { const p = place(s.ha + turn, s.r); return [p.x, p.y, s.s * 1.5] as const }) },
    { k: 'stars', z: -290, color: '#7cc8ff', pts: GROUPS.flatMap((g) => { const p = place(g.ha + turn); return g.stars.map(([dx, dy]) => [p.x + dx, p.y + dy, 5] as const) }) },
    { k: 'ground', y: 318, horizon: GROUND - 2, colors: ['#26305e', '#171d40'] },
    // Palmyras, the state tree
    { k: 'palm', x: 214, y: 318, h: 92 },
    { k: 'palm', x: 262, y: 310, h: 62, z: -30 },
    ...(trail > 0 ? [{ k: 'meteor', from: [400, 70], to: [head.x, head.y], burning: falling, fade: trail } as const] : []),
  ]

  return (
    <TamilSlide
      title={t('The night a star fell for a king', 'மன்னனுக்காக ஒரு மீன் விழுந்த இரவு')}
      lead={
        <>
          {t('Around the 2nd century, the poet Kudalur Kizhar saw a star fall: ', 'சுமார் 2-ஆம் நூற்றாண்டில், கூடலூர் கிழார் ஒரு விண்மீன் விழுவதைக் கண்டார்: ')}
          <span lang="ta" className="font-semibold text-sun">“ஒருமீன் விழுந்தன்றால், விசும்பினானே”</span>
          {t(', “a star has fallen from the sky”. First he read the time from the stars.', '. ஆனால் முதலில் அவர் விண்மீன்களைக் கொண்டு நேரத்தைச் சொன்னார்.')}
        </>
      }
      visual={
        <div className="space-y-4 rounded-2xl border border-space-700 bg-[#03040b] p-4">
          <InkStage viewBox={VIEW} label={t('Night sky facing south. Star groups rise on the left and set on the right; near midnight a fireball crosses the sky', 'தெற்கு நோக்கிய இரவு வானம். இடப்புறம் உதிக்கும் விண்மீன்கள் வலப்புறம் மறைகின்றன; நள்ளிரவில் ஓர் எரிகல் கடக்கிறது')} items={items} className="w-full rounded-xl">
            {(flat) => (<>
            <defs>
              <clipPath id="sky229"><rect width="640" height={GROUND} /></clipPath>
              <linearGradient id="train229" gradientUnits="userSpaceOnUse" x1={400} y1={70} x2={head.x - 1} y2={head.y + 1}>
                <stop offset="0" stopColor="#ff8a3c" stopOpacity="0" />
                <stop offset="1" stopColor="#ffe2a6" />
              </linearGradient>
            </defs>
            <g clipPath="url(#sky229)">
              {flat && STARS.map((s, i) => {
                const p = place(s.ha + turn, s.r)
                return <circle key={i} cx={p.x} cy={p.y} r={s.s} fill="#cfd6f5" opacity={0.6} />
              })}
              {GROUPS.map((g) => {
                const p = place(g.ha + turn)
                const anchor = p.x > 520 ? 'end' : p.x < 120 ? 'start' : 'middle'
                return (
                  <g key={g.name[0]}>
                    {flat && g.stars.map(([dx, dy], i) => <circle key={i} cx={p.x + dx} cy={p.y + dy} r={3.4} fill="#6ec3ff" />)}
                    <text x={p.x} y={p.y - 22} textAnchor={anchor} fontSize={20} fontWeight={700} fill="var(--color-star)">{t(...g.name)}</text>
                  </g>
                )
              })}
              {flat && trail > 0 && <line x1={400} y1={70} x2={head.x} y2={head.y} stroke="url(#train229)" strokeWidth={7} strokeLinecap="round" opacity={trail} />}
              {flat && falling && <circle cx={head.x} cy={head.y} r={10} fill="#fff4d6" />}
            </g>
            {flat && <path d={`M0 ${GROUND}Q160 ${GROUND - 12} 320 ${GROUND}T640 ${GROUND - 4}V342H0Z`} fill="#141a38" />}
            {flat && <g stroke="#232b55" strokeWidth={8} strokeLinecap="round">
              <path d="M222 304L228 236" />
              {[-75, -45, -15, 15, 45, 75].map((a) => <path key={a} strokeWidth={6} d={`M228 236l${Math.sin(a * RAD) * 28} ${-Math.cos(a * RAD) * 25}`} />)}
            </g>}
            <text x={14} y={328} fontSize={20} fill="var(--color-dim)">{t('East: rising', 'கிழக்கு: உதயம்')}</text>
            <text x={320} y={328} fontSize={20} fill="var(--color-dim)" textAnchor="middle">{t('South', 'தெற்கு')}</text>
            <text x={626} y={328} fontSize={20} fill="var(--color-dim)" textAnchor="end">{t('West: setting', 'மேற்கு: மறைவு')}</text>
            </>)}
          </InkStage>
          <div className="flex items-end gap-4">
            <PlayButton
              playing={playing}
              onToggle={() => {
                if (!playing && hour >= 9) setHour(4)
                setPlaying(!playing)
              }}
            />
            <div className="min-w-0 flex-1">
              <Slider label={t('Hours after sunset', 'சூரியன் மறைந்த பின் மணி நேரம்')} value={hour} min={2} max={11} step={0.05} onChange={(v) => { setPlaying(false); setHour(v) }} display={hour.toFixed(1)} />
            </div>
          </div>
        </div>
      }
      notesBeside
      panel={
        <>
          <Callout color={falling ? '#ff8a3c' : 'var(--color-earth)'}>
            {falling
              ? t('The star falls!', 'மீன் விழுகிறது!')
              : hour < FALL
                ? t('Watch the star clock turn', 'விண்மீன் கடிகாரம் சுழல்வதைப் பாருங்கள்')
                : t('Its glowing trail fades slowly', 'அதன் ஒளித்தடம் மெல்ல மங்குகிறது')}
          </Callout>
          <Panel>
            <Stat label={t('Time by the old measure', 'பழைய அளவில் நேரம்')} value={t(`${(hour * 2.5).toFixed(1)} naazhigai`, `${(hour * 2.5).toFixed(1)} நாழிகை`)} hint={t('1 naazhigai = 24 minutes; 60 make a day', '1 நாழிகை = 24 நிமிடம்; ஒரு நாளுக்கு 60')} />
          </Panel>
          <Panel>
            <p>{t('The poet took it as a sign that his Chera king would die, and seven days later he did. Meteors do not foretell deaths. But the poem is a careful sky report.', 'தன் சேர மன்னன் இறப்பான் என்பதன் அறிகுறியாகப் புலவர் இதைக் கருதினார்; ஏழு நாளில் மன்னன் இறந்தான். எரிகற்கள் மரணத்தை முன்னறிவிப்பதில்லை. ஆனால் இப்பாடல் கவனமான ஒரு வானக் குறிப்பு.')}</p>
          </Panel>
          <BasicOnly>
            <Panel><p className="text-dim">{t('Three groups tell the time: one high, one rising, one setting. Which is which when the star falls?', 'மூன்று விண்மீன் கூட்டங்கள் நேரம் சொல்கின்றன: ஒன்று உச்சியில், ஒன்று உதயத்தில், ஒன்று மறைவில். மீன் விழும்போது எது எங்கே?')}</p></Panel>
          </BasicOnly>
          <Advanced title={t('Comet or fireball?', 'வால்மீனா, எரிகல்லா?')}>
            <p>{t('Some proposed Halley’s Comet of 141 CE. But a comet hangs in the sky for weeks; this object crossed it and was gone. Venkateswaran and Kapoor (2026) conclude it was a fireball, 16¼ naazhigai (6.5 hours) after sunset in the month of Panguni. The path drawn here is simplified.', 'சிலர் இதைக் கி.பி. 141-இன் ஹேலி வால்மீன் என்றனர். ஆனால் வால்மீன் வாரக்கணக்கில் வானில் இருக்கும்; இதுவோ கடந்து மறைந்தது. பங்குனி மாதத்தில், சூரியன் மறைந்து 16¼ நாழிகையில் (6.5 மணி) தோன்றிய எரிகல் என்று வெங்கடேஸ்வரனும் கபூரும் (2026) முடிவு செய்கின்றனர். இங்குள்ள பாதை எளிமைப்படுத்தப்பட்டது.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
