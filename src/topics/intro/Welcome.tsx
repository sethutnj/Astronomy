import { useNavigate } from 'react-router-dom'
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
const PATH = 'M 470 420 C 560 330 620 330 700 330 S 780 420 850 408 S 980 390 1040 326 S 960 240 898 214 S 960 120 1080 116'

const ITEMS: Item[] = [
  { k: 'earth', x: 420, y: 590, r: 236, depth: 170, turn: -170, pitch: -8, tilt: 0, detail: 5, ...SUNLIT },
  { k: 'moon', x: 700, y: 330, r: 34, detail: 3, ...SUNLIT },
  { k: 'sun', x: 850, y: 408, r: 54, detail: 3 },
  { k: 'planet', id: 'saturn', x: 1040, y: 326, r: 28, detail: 2 },
  { k: 'blackhole', x: 898, y: 214, r: 20 },
  { k: 'galaxy', type: 'Sc', x: 1080, y: 116, r: 78, pitch: 48, tilt: 18 },
  { k: 'satellite', x: 420, y: 590, r: 15, orbit: { a: 275, b: 70, lean: 62, seconds: 40, start: 0.95, depth: 200, color: '#ffb347' } },
]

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
      <h1 className={`font-display font-extrabold text-balance text-star ${ta ? 'text-4xl leading-[1.15] lg:text-[3.2rem]' : 'text-5xl leading-[0.98] tracking-[-0.035em] lg:text-[4.4rem]'}`}>{t('Exploring the Universe', 'பிரபஞ்சத்தை ஆராய்வோம்')}</h1>
      <p className="mt-4 max-w-[27rem] text-xl leading-snug text-pretty text-dim">{t('Start at home, travel out past the Moon and the planets, and end among the galaxies.', 'வீட்டிலிருந்து தொடங்கி, நிலாவையும் கோள்களையும் கடந்து, விண்மீன் திரள்கள் வரை செல்வோம்.')}</p>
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
