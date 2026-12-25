import { useId, type ReactNode } from 'react'
import { useWide } from '../../hooks/useWide'

/** The one place every slide of this story shows: a field at dawn, looking south-east. x grows towards the south. */
const W = 1600
const H = 800
export const HORIZON = 600

/** Repeatable "random" numbers from 0 to 1, so the drawing is the same every time. */
const rnd = (n: number) => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453
  return v - Math.floor(v)
}

const TREES = (() => {
  let d = `M-20 ${HORIZON + 6}`
  for (let i = 0; i <= 160; i++) d += `L${i * 10.25 - 20} ${(HORIZON - 5 - rnd(i) * 9 - 7 * Math.max(0, Math.sin(i * 0.21 + 1)) - 5 * Math.max(0, Math.sin(i * 0.067))).toFixed(1)}`
  return `${d}L${W + 20} ${HORIZON + 6}Z`
})()

const GRASS = Array.from({ length: 420 }, (_, i) => {
  const depth = rnd(i + 900) ** 0.7
  const x = rnd(i + 300) * W
  const y = HORIZON + 22 + depth * 185
  const h = 4 + depth * 20
  return `M${x.toFixed(1)} ${y.toFixed(1)}q${(rnd(i) * 3 - 1.5).toFixed(1)} ${(-h * 0.6).toFixed(1)} ${(rnd(i + 50) * 14 - 7).toFixed(1)} ${(-h).toFixed(1)}`
}).join('')

/** A palmyra palm, far off on the horizon. */
function Palmyra({ x, h }: { x: number; h: number }) {
  const r = h * 0.24
  return (
    <g transform={`translate(${x} ${HORIZON})`} stroke="#0a0a18" strokeLinecap="round" fill="none">
      <path d={`M0 2Q${h * 0.03} ${-h * 0.5} 0 ${-h}`} strokeWidth={h * 0.045} />
      {Array.from({ length: 13 }, (_, i) => {
        const a = ((-115 + i * 19.2) * Math.PI) / 180
        return <path key={i} d={`M0 ${-h}L${(Math.sin(a) * r).toFixed(1)} ${(-h - Math.cos(a) * r).toFixed(1)}`} strokeWidth={h * 0.055} />
      })}
    </g>
  )
}

/** Outlines of three standing stones, one unit tall, rough and a little uneven like split granite. */
const STONES = [
  'M-.2 .02L-.215 -.3L-.18 -.62L-.15 -.88L-.06 -.985L.04 -1L.12 -.93L.165 -.7L.2 -.36L.215 .02Z',
  'M-.17 .02L-.19 -.34L-.165 -.7L-.1 -.93L.02 -1L.1 -.955L.135 -.76L.17 -.4L.19 .02Z',
  'M-.23 .02L-.22 -.28L-.2 -.6L-.2 -.82L-.1 -.95L.05 -.98L.16 -1L.19 -.72L.2 -.34L.225 .02Z',
]

export function Stone({ x, y, h, kind = 0, lit = 0.35 }: { x: number; y: number; h: number; kind?: 0 | 1 | 2; lit?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx={h * 0.34} ry={h * 0.045} cy={h * 0.015} fill="#04040c" opacity={0.7} />
      <g transform={`scale(${h})`}>
        <path d={STONES[kind]} fill="#262338" />
        <path d={STONES[kind]} fill="url(#dawn-stone)" style={{ opacity: lit, transition: 'opacity 400ms' }} />
        <path d={STONES[kind]} fill="#000" filter="url(#dawn-rough)" opacity={0.5} />
        <path d={STONES[kind]} fill="none" stroke="#ffc27a" strokeWidth={0.012} strokeLinejoin="round" style={{ opacity: Math.min(1, lit * 1.1), transition: 'opacity 400ms' }} />
      </g>
    </g>
  )
}

export type View = readonly [x: number, y: number, width: number, height: number]
export type SunSpot = {
  x: number
  /** Height of its centre above the horizon. */
  up: number
  r?: number
  /** The Moon in front of it, for an eclipse: place and size counted in Sun radii, right and up. */
  moon?: { x: number; y: number; k: number }
}

type ArtProps = {
  /** How far the light has come: 0 at night, 1 with the Sun up. */
  light: number
  sun?: SunSpot
  view: View
  /** Drawn standing on the field, in front of everything. */
  children?: ReactNode
}

/** The field and sky, to go inside an svg. Also used for the evening pictures, where it looks west. */
export function DawnArt({ light, sun, view: [x, y, w, h], children }: ArtProps) {
  const mask = useId()
  const r = sun?.r ?? 44
  return (
    <>
    <defs>
      <linearGradient id="dawn-night" x2="0" y2="1">
        <stop offset="0" stopColor="#070a1e" /><stop offset=".5" stopColor="#141a42" /><stop offset=".75" stopColor="#3a2f5c" />
      </linearGradient>
      <linearGradient id="dawn-day" x2="0" y2="1">
        <stop offset="0" stopColor="#070a1e" /><stop offset=".3" stopColor="#1c2150" /><stop offset=".52" stopColor="#5b3560" /><stop offset=".66" stopColor="#b9553f" /><stop offset=".75" stopColor="#f59a45" />
      </linearGradient>
      <radialGradient id="dawn-glow">
        <stop offset="0" stopColor="#ffe3a8" stopOpacity=".95" /><stop offset=".16" stopColor="#ffb14e" stopOpacity=".6" /><stop offset=".45" stopColor="#f47721" stopOpacity=".22" /><stop offset="1" stopColor="#f47721" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="dawn-disc" x2="0" y2="1"><stop offset="0" stopColor="#fff6d8" /><stop offset="1" stopColor="#ffbf55" /></linearGradient>
      <linearGradient id="dawn-ground" x2="0" y2="1"><stop offset="0" stopColor="#3a2436" /><stop offset=".25" stopColor="#1c1528" /><stop offset="1" stopColor="#090812" /></linearGradient>
      <linearGradient id="dawn-stone" x2="1" y2=".3"><stop offset="0" stopColor="#f2a35c" /><stop offset=".45" stopColor="#a8683f" /><stop offset="1" stopColor="#5a3b3a" /></linearGradient>
      <linearGradient id="dawn-shade"><stop offset="0" stopColor="#070a1e" stopOpacity=".82" /><stop offset=".4" stopColor="#070a1e" stopOpacity=".6" /><stop offset=".53" stopColor="#070a1e" stopOpacity="0" /></linearGradient>
      <filter id="dawn-rough" x="0" y="0" width="1" height="1">
        <feTurbulence type="fractalNoise" baseFrequency=".045 .03" numOctaves={4} seed={8} />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 .03  2.6 0 0 0 -.95" />
        <feComposite in2="SourceGraphic" operator="in" />
      </filter>
      <clipPath id="dawn-sky"><rect x={-20} y={-20} width={W + 40} height={HORIZON + 20} /></clipPath>
    </defs>

    <rect x={x} y={y} width={w} height={h} fill="url(#dawn-night)" />
    <rect x={x} y={y} width={w} height={h} fill="url(#dawn-day)" opacity={light} />
    {/* Stars fade as the light grows */}
    <g fill="#e8ecff" opacity={Math.max(0, 0.9 - light)}>
      {Array.from({ length: 130 }, (_, i) => <circle key={i} cx={rnd(i + 20) * W} cy={rnd(i + 70) * 480} r={0.6 + rnd(i) * 1.4} opacity={0.3 + rnd(i + 5) * 0.7} />)}
    </g>
    {sun && (
      <g clipPath="url(#dawn-sky)">
        <circle cx={sun.x} cy={HORIZON - sun.up} r={430} fill="url(#dawn-glow)" opacity={0.35 + light * 0.65} />
        {sun.moon && (
          <mask id={mask}>
            <circle cx={sun.x} cy={HORIZON - sun.up} r={r + 2} fill="#fff" />
            <circle cx={sun.x + sun.moon.x * r} cy={HORIZON - sun.up - sun.moon.y * r} r={sun.moon.k * r} fill="#000" />
          </mask>
        )}
        <circle cx={sun.x} cy={HORIZON - sun.up} r={r} fill="url(#dawn-disc)" mask={sun.moon && `url(#${mask})`} />
      </g>
    )}
    <path d={TREES} fill="#120f20" />
    <Palmyra x={1430} h={104} /><Palmyra x={1492} h={76} />
    <rect x={-20} y={HORIZON} width={W + 40} height={H - HORIZON + 20} fill="url(#dawn-ground)" />
    {sun && <ellipse cx={sun.x} cy={HORIZON + 40} rx={330} ry={40} fill="url(#dawn-glow)" opacity={0.4 * light} />}
    <path d={GRASS} fill="none" stroke="#07070f" strokeWidth={2} />
      {children}
    </>
  )
}

type Props = Omit<ArtProps, 'view'> & {
  label: string
  /** Part of the picture shown on phones. */
  phoneView?: View
  /** The words and controls, over the open sky on the left. */
  text: ReactNode
  /** Further reading and sources. On phones these go under the picture, so controls sit right above it. */
  after?: ReactNode
}

/** A full-frame picture with words over the sky. On phones the words come first and the picture sits under them. */
export function DawnSlide({ label, phoneView = [840, 330, 640, 470], text, after, children, ...art }: Props) {
  const wide = useWide()
  const view: View = wide ? [0, 0, W, H] : phoneView
  return (
    <div data-frame={wide ? '' : undefined} className="stage relative flex flex-col overflow-hidden rounded-2xl border border-space-700 bg-[#070a1e] text-star lg:h-full">
      <svg viewBox={view.join(' ')} preserveAspectRatio="xMidYMax slice" className={wide ? 'absolute inset-0 h-full w-full' : 'order-2 w-full'} role="img" aria-label={label}>
        <DawnArt {...art} view={view}>
          {wide && <rect width={W} height={H} fill="url(#dawn-shade)" />}
          {children}
        </DawnArt>
      </svg>
      <div className="relative order-1 flex flex-col px-5 pt-6 pb-2 lg:h-full lg:w-[52%] lg:justify-center lg:py-4 lg:pr-4 lg:pl-12">{text}{wide && after}</div>
      {!wide && after && <div className="relative order-3 px-5 pb-5">{after}</div>}
    </div>
  )
}
