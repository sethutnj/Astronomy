import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { Dome, FallingStar, Kolam, LeafBook, Lotus, MoonCount, MoonLander, NewYearTray, ShadowStick, SunStones, Temple, Watcher, Waves } from '../../components/ink/Doodles'
import { InkSun, Word } from '../../components/ink/Ink'
import { CHALK } from '../../components/ink/shape'
import { useLang } from '../../hooks/useLang'
import { useWide } from '../../hooks/useWide'
import type { Bi } from './lib'

type Spot = readonly [x: number, y: number, scale: number]
type Drawing = { slide: number; name: Bi; when: Bi; art: ReactNode; wide: Spot; tall: Spot; /** Height of the drawing before scaling. */ h: number }
const [TOP, LOW] = [250, 550]
/**
 * Oldest first, each opening its slide. `wide` and `tall` are its places on a screen and on a phone.
 * Dates are the ones given on the slides. Chittirai 1 stands where it fell on the equinox (see NewYear.tsx).
 */
const DRAWINGS: Drawing[] = [
  { slide: 2, name: ['4,000 years', '4,000 ஆண்டுகள்'], when: ['the whole story', 'முழுக் கதை'], art: <><Temple clouds /><g transform="translate(130 0)"><Watcher /></g></>, wide: [128, LOW, 0.84], tall: [92, 440, 0.55], h: 420 },
  { slide: 3, name: ['Sun stones', 'சூரியக் கற்கள்'], when: ['c. 1200–200 BCE', 'கி.மு. சுமார் 1200–200'], art: <SunStones />, wide: [392, TOP, 0.76], tall: [290, 236, 0.7], h: 145 },
  { slide: 4, name: ['Five landscapes', 'ஐந்திணை'], when: ['Sangam age', 'சங்க காலம்'], art: <Lotus />, wide: [493, LOW, 0.76], tall: [290, 440, 0.7], h: 150 },
  { slide: 5, name: ['A star fell', 'ஒருமீன் விழுந்தன்று'], when: ['2nd century CE', 'கி.பி. 2-ஆம் நூற்றாண்டு'], art: <FallingStar />, wide: [594, TOP, 0.76], tall: [100, 680, 0.7], h: 196 },
  { slide: 6, name: ['Chittirai 1', 'சித்திரை 1'], when: ['on the equinox, c. 500', 'சம இரவு நாளில், சுமார் 500'], art: <NewYearTray />, wide: [695, LOW, 0.76], tall: [290, 680, 0.7], h: 192 },
  { slide: 7, name: ['Paripadal', 'பரிபாடல்'], when: ['634 CE?', 'கி.பி. 634?'], art: <LeafBook />, wide: [796, TOP, 0.76], tall: [100, 910, 0.7], h: 190 },
  { slide: 8, name: ['Moon verses', 'நிலவின் வாக்கியம்'], when: ['c. 1282', 'சுமார் 1282'], art: <MoonCount />, wide: [897, LOW, 0.76], tall: [290, 910, 0.7], h: 190 },
  { slide: 9, name: ['Stick and shadow', 'குச்சியும் நிழலும்'], when: ['1760s', '1760கள்'], art: <ShadowStick />, wide: [998, TOP, 0.76], tall: [100, 1140, 0.7], h: 200 },
  { slide: 10, name: ['Telescopes', 'தொலைநோக்கிகள்'], when: ['from 1786', '1786 முதல்'], art: <Dome />, wide: [1099, LOW, 0.76], tall: [290, 1140, 0.7], h: 195 },
  { slide: 11, name: ['To the Moon', 'நிலவை நோக்கி'], when: ['from 2008', '2008 முதல்'], art: <MoonLander />, wide: [1200, TOP, 0.76], tall: [100, 1370, 0.7], h: 204 },
]

/** The dotted way from each drawing to the next, as on the Welcome slide. It runs between the drawings, never through a name. */
function way(wide: boolean) {
  const spots = DRAWINGS.map((d) => ({ at: wide ? d.wide : d.tall, h: d.h }))
  return spots.slice(1).map(({ at: [x, y, s], h }, i) => {
    const { at: [px, py, ps], h: ph } = spots[i]
    const roof = y - h * s - 8
    if (wide) {
      // One wave: down to the roof of each lower drawing, up to the date under each upper one.
      if (i === 0) return `M288 ${LOW - 78}C350 ${LOW - 78} ${x} ${y + 150} ${x} ${y + 62}`
      const [from, to] = y > py ? [py + 62, roof] : [py - ph * ps - 8, y + 62]
      return `M${px} ${from}C${px} ${(from + to) / 2 + (to - from) * 0.2} ${x} ${(from + to) / 2 - (to - from) * 0.2} ${x} ${to}`
    }
    if (i === 0) return 'M138 224C160 200 186 206 210 214'
    if (y === py) return `M${px + 104 * ps + 7} ${y - 28}H${x - 104 * s - 6}`
    return x === px ? `M${x} ${py + 54}V${roof}` : `M${px} ${py + 54}C${px} ${py + 92} ${x} ${roof - 38} ${x} ${roof}`
  }).join('')
}

/** The topic's opening page: ten ink drawings on a dotted way through time, each leading to its slide. */
export function CoverSlide() {
  const { lang, t } = useLang()
  const wide = useWide()
  const navigate = useNavigate()
  const ta = lang === 'ta'
  const title = t('Tamil Astronomy', 'தமிழர் வானியல்')
  const open = (slide: number) => navigate(`/topic/tamil-astronomy/${slide}`)
  return (
    <div data-frame={wide ? '' : undefined} className="h-full">
      <h1 className="sr-only">{title}</h1>
      <svg viewBox={wide ? '0 0 1300 610' : '0 0 390 1435'} className="block h-full w-full" role="group" aria-label={title}>
        <g aria-hidden="true">
          <text x={wide ? 30 : 16} y={wide ? 58 : 52} fontSize={wide ? 56 : ta ? 41 : 43} fontWeight={800} className="font-display" fill={CHALK}>{title}</text>
          {wide ? <><Waves x={30} y={84} n={9} /><InkSun x={250} y={156} r={21} /><Kolam x={1254} y={552} r={25} tilt={14} /><Kolam kind="flower" x={1226} y={460} r={18} tilt={-8} /><Kolam kind="knot" x={342} y={568} r={21} tilt={-12} /></> : <><Waves x={18} y={80} n={7} /><Kolam x={302} y={1322} r={27} tilt={14} /><Kolam kind="flower" x={248} y={1268} r={18} tilt={-8} /><Kolam kind="knot" x={238} y={1366} r={21} tilt={-12} /></>}
          <path d={way(wide)} fill="none" stroke="#7f8fd8" strokeWidth={2.4} strokeDasharray="2 9" strokeLinecap="round" />
        </g>
        {DRAWINGS.map(({ slide, name, when, art, wide: a, tall, h }) => {
          const [x, y, s] = wide ? a : tall
          return (
            <g key={slide} role="link" tabIndex={0} aria-label={`${t(...name)}, ${t(...when)}`} className="group cursor-pointer outline-none" onClick={() => open(slide)} onKeyDown={(e) => { if (e.key === 'Enter') open(slide) }}>
              <rect x={x - 100 * s} y={y - h * s} width={200 * s} height={h * s + 52} fill="transparent" />
              <g transform={`translate(${x} ${y}) scale(${s})`}>
                <g className="origin-bottom transition-transform duration-200 ease-snappy [transform-box:fill-box] group-hover:-rotate-2 group-hover:scale-[1.04] group-focus-visible:scale-[1.06]">{art}</g>
              </g>
              <Word x={x} y={y + 28} size={wide ? (ta ? 17.5 : 21) : ta ? 15 : 18} tilt={0}>{t(...name)}</Word>
              <text x={x} y={y + 49} textAnchor="middle" fontSize={ta ? 13.5 : 16} fontWeight={600} fill="var(--color-sun)">{t(...when)}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
