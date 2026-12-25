import { useNavigate } from 'react-router-dom'
import { ChangingWord } from '../../components/ChangingWord'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'
import { StageFit } from '../../components/StageFit'
import { useLang } from '../../hooks/useLang'
import { useWide } from '../../hooks/useWide'

const VIEW = [0, 0, 1200, 560] as const
const SUNLIT = { sun: [-0.62, 0.55, 0.55], night: 0.1 } as const

/** Stops on the way out from Earth, each opening its topic. `at` is where the name is written. */
type Stop = { to: string; name: readonly [en: string, ta: string]; x: number; y: number; r: number; at: number }
const STOPS: Stop[] = [
  { to: 'earth-moon-sun', name: ['Moon', 'நிலா'], x: 700, y: 330, r: 34, at: 58 },
  { to: 'stars', name: ['Sun', 'சூரியன்'], x: 850, y: 408, r: 58, at: 84 },
  { to: 'solar-system', name: ['Planets', 'கோள்கள்'], x: 1040, y: 326, r: 52, at: 74 },
  { to: 'black-holes-exoplanets', name: ['Black holes', 'கருந்துளைகள்'], x: 898, y: 214, r: 54, at: 72 },
  { to: 'galaxies', name: ['Galaxies', 'விண்மீன் திரள்கள்'], x: 1080, y: 116, r: 76, at: 80 },
]
const PATH = 'M 490 440 C 560 345 620 330 700 330 S 780 420 850 408 S 980 390 1040 326 S 960 240 898 214 S 960 120 1080 116'

const ITEMS: Item[] = [
  { k: 'earth', x: 420, y: 642, r: 236, depth: 170, turn: -170, pitch: -8, tilt: 0, detail: 5, ...SUNLIT },
  { k: 'moon', x: 700, y: 330, r: 34, detail: 3, ...SUNLIT },
  { k: 'sun', x: 850, y: 408, r: 54, detail: 3 },
  { k: 'planet', id: 'saturn', x: 1040, y: 326, r: 28, detail: 2 },
  { k: 'blackhole', x: 898, y: 214, r: 20 },
  { k: 'galaxy', type: 'Sc', x: 1080, y: 116, r: 78, pitch: 48, tilt: 18 },
  { k: 'satellite', x: 420, y: 642, r: 15, orbit: { a: 275, b: 70, lean: 62, seconds: 40, start: 0.95, depth: 200, color: '#ffb347' } },
]

/** What the title's big word changes through. */
const PLACES = {
  en: ['Universe', 'Earth', 'Moon', 'Sun', 'Planets', 'Galaxies'].map((text) => ({ text })),
  ta: [{ text: 'பிரபஞ்சத்தை' }, { text: 'பூமியை' }, { text: 'நிலாவை' }, { text: 'சூரியனை' }, { text: 'கோள்களை' }, { text: 'விண்மீன் திரள்களை', size: 0.66 }],
}

const Tasc = () => <span className="font-brand text-tasc">TASC</span>

/** The opening slide: the whole course in one picture, from home to the far galaxies. */
export function WelcomeSlide() {
  const { lang, t } = useLang()
  const wide = useWide()
  const navigate = useNavigate()
  const ta = lang === 'ta'
  const picture = (
    <Stage3D
      viewBox={VIEW}
      className="w-full"
      label={t('A path from Earth past the Moon, the Sun, a planet and a black hole to a galaxy', 'பூமியிலிருந்து நிலா, சூரியன், கோள், கருந்துளை வழியாக ஒரு விண்மீன் திரள் வரை செல்லும் பாதை')}
      items={ITEMS}
      under={<path d={PATH} fill="none" stroke="#7f8fd8" strokeWidth={2} strokeDasharray="2 9" strokeLinecap="round" opacity={0.8} />}
    >
      {() => STOPS.map((s) => (
        <g key={s.to} role="link" tabIndex={0} aria-label={t(...s.name)} className="group cursor-pointer outline-none" onClick={() => navigate(`/topic/${s.to}/1`)} onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/topic/${s.to}/1`) }}>
          <circle cx={s.x} cy={s.y} r={s.r + 14} fill="transparent" stroke="var(--color-tasc)" strokeWidth={2.5} className="[stroke-opacity:0] transition-[stroke-opacity] duration-150 group-hover:[stroke-opacity:1] group-focus-visible:[stroke-opacity:1]" />
          <text x={s.x} y={s.y + s.at} textAnchor="middle" fontSize={ta ? 18 : 21} fontWeight={700} fill="#f5f3e7" stroke="#03040b" strokeWidth={5} paintOrder="stroke">{t(...s.name)}</text>
        </g>
      ))}
    </Stage3D>
  )
  const words = (
    <>
      {/* One big word carries the title */}
      {ta ? (
        <h1 className="font-display font-extrabold text-star">
          <span className="block text-2xl leading-tight lg:text-[2.1rem]"><Tasc /> உடன்</span>{' '}
          <ChangingWord words={PLACES.ta} className="text-[min(2.9rem,10.4vw)] leading-[1.2] lg:text-[5.2rem]" />{' '}
          <span className="block text-3xl leading-tight lg:text-[2.7rem]">ஆராய்வோம்</span>
        </h1>
      ) : (
        <h1 className="font-display font-extrabold text-star">
          <span className="block text-3xl leading-none tracking-[-0.02em] lg:text-[2.7rem]">Explore the</span>{' '}
          <ChangingWord words={PLACES.en} className="-ml-[0.04em] font-wide text-[min(4rem,14.5vw)] leading-[1] tracking-[-0.02em] lg:text-[6.6rem]" />{' '}
          <span className="block text-3xl leading-tight tracking-[-0.02em] lg:text-[2.7rem]">with <Tasc /></span>
        </h1>
      )}
      <p className="mt-3 max-w-[29rem] text-xl leading-snug whitespace-pre-line text-star">{t('Something is always happening above you.\nLook up!', 'வானில் எப்போதும் ஏதோ ஒன்று நிகழ்கிறது.\nமேலே பாருங்கள்!')}</p>
    </>
  )
  if (!wide)
    return (
      <div>
        {words}
        <div className="-mx-4 mt-6 overflow-hidden">{picture}</div>
      </div>
    )
  return (
    <div data-frame className="h-full">
      <div className="stage relative h-full overflow-hidden rounded-2xl border border-space-700 bg-[#03040b]">
        <StageFit>{picture}</StageFit>
        <div className="pointer-events-none absolute top-9 left-10 max-w-[36rem]">{words}</div>
      </div>
    </div>
  )
}
