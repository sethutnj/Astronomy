import { useId, type ReactNode } from 'react'
import { HORIZON, type View } from './scene'

/** A field at dawn or dusk, for the event pictures. */
const W = 1600
const H = 800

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
