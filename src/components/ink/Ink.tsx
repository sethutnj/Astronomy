import { useContext, type ReactNode } from 'react'
import { blob, CHALK, EDGE, INK, Plate, PLATE_LINE, rnd, rough, spark, toned } from './shape'

/** One flat-coloured shape with an ink outline. With `edge`, it is a cut-out with a white border that wide. `bright` keeps its colour on a plate. */
export function Cut({ d, fill = 'none', w = 2.4, edge = 0, line = INK, bright = false }: { d: string; fill?: string; w?: number; edge?: number; line?: string; bright?: boolean }) {
  if (useContext(Plate)) return <path d={d} style={{ fill: bright ? toned(fill, 88) : toned(fill) }} stroke={line === INK ? (bright ? '#0c1225' : PLATE_LINE) : line} strokeWidth={Math.max(1.2, w * 0.62)} strokeLinejoin="round" strokeLinecap="round" />
  return (
    <>
      {edge > 0 && <path d={d} fill={EDGE} stroke={EDGE} strokeWidth={Math.max(edge * 2 + w - 2, w + 1.6)} strokeLinejoin="round" strokeLinecap="round" />}
      <path d={d} fill={fill} stroke={line} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
    </>
  )
}

/** Loose ink lines. */
export function Line({ d, w = 2.4, color = INK }: { d: string; w?: number; color?: string }) {
  const plate = useContext(Plate)
  if (plate && color === EDGE) return null
  const [stroke, width] = !plate ? [color, w] : color === INK ? [PLATE_LINE, w > 6 ? w - 1.6 : Math.max(1.2, w * 0.6)] : [color.startsWith('#') ? toned(color, 62) : color, w]
  return <path d={d} fill="none" style={{ stroke }} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
}

export function InkSun({ x, y, r, color = '#efcf55', rays = true }: { x: number; y: number; r: number; color?: string; rays?: boolean }) {
  return (
    <g>
      <Cut d={blob(x, y, r, r, 3)} fill={color} w={Math.max(1.8, r * 0.09)} edge={r * 0.16} />
      <path d={`M${x - r * 0.62} ${y + r * 0.2}A${r * 0.66} ${r * 0.66} 0 0 0 ${x + r * 0.3} ${y + r * 0.6}`} fill="none" stroke="#d9a53a" strokeWidth={r * 0.14} strokeLinecap="round" />
      {rays && Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2 + 0.2
        const [p, q] = [r * 1.38, r * (1.68 + rnd(i) * 0.2)]
        return <Line key={i} d={`M${x + Math.cos(a) * p} ${y + Math.sin(a) * p}L${x + Math.cos(a) * q} ${y + Math.sin(a) * q}`} w={Math.max(1.8, r * 0.09)} color={CHALK} />
      })}
    </g>
  )
}

export function InkMoon({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <Cut d={blob(x, y, r, r, 5)} fill="#e9e1cb" w={Math.max(1.6, r * 0.08)} edge={r * 0.16} bright />
      {([[-0.35, -0.25, 0.22], [0.3, 0.1, 0.16], [-0.1, 0.45, 0.18], [0.25, -0.5, 0.11]] as const).map(([a, b, c], i) => (
        <Cut key={i} d={blob(x + a * r, y + b * r, c * r, c * r * 0.85, i + 2, 0.08)} fill="#c8bb9d" w={Math.max(0.8, r * 0.035)} bright />
      ))}
    </g>
  )
}

export function InkEarth({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <Cut d={blob(x, y, r, r, 7)} fill="#63a7cd" w={Math.max(1.6, r * 0.08)} edge={r * 0.16} />
      <g transform={`translate(${x} ${y}) scale(${r})`} fill="#69a459" stroke={INK} strokeWidth={0.05} strokeLinejoin="round">
        <path d="M-.62 -.55Q-.2 -.85 .25 -.7Q.6 -.5 .5 -.3L.28 -.2Q.2 .1 .1 .22Q0 0 -.12 -.18Q-.4 -.1 -.62 -.25Z" />
        <path d="M-.85 .02Q-.6 -.05 -.5 .15Q-.45 .5 -.62 .6Q-.8 .35 -.85 .02Z" />
        <path d="M.35 .4Q.6 .28 .72 .42Q.6 .66 .4 .62Z" />
      </g>
    </g>
  )
}

const PLANETS: Record<string, string> = { mercury: '#b9b0a6', venus: '#dfc98f', mars: '#c96c4c', jupiter: '#d4ac89', saturn: '#dcc78f', uranus: '#9fcacd', neptune: '#6488c6' }
export function InkPlanet({ id, x, y, r }: { id: string; x: number; y: number; r: number }) {
  const w = Math.max(1.5, r * 0.09)
  return (
    <g>
      {id === 'saturn' && <Cut d={blob(x, y, r * 1.9, r * 0.55, 4, 0.01)} fill="#f5eaca" w={w} edge={2} bright />}
      <Cut d={blob(x, y, r, r, 9)} fill={PLANETS[id] ?? '#ccc'} w={w} edge={id === 'saturn' ? 0 : 2.5} bright />
      {id === 'saturn' && <Line d={`M${x - r * 1.75} ${y + r * 0.16}Q${x} ${y + r * 0.95} ${x + r * 1.75} ${y + r * 0.16}`} w={w} />}
      {id === 'jupiter' && [-0.3, 0.25].map((k) => <Line key={k} d={`M${x - r * 0.85} ${y + r * k}Q${x} ${y + r * (k + 0.2)} ${x + r * 0.85} ${y + r * k}`} w={w} color="#96674c" />)}
    </g>
  )
}

/** A standing stone, base at y. */
export function InkStone({ x, y, h, lit = false }: { x: number; y: number; h: number; lit?: boolean }) {
  const plate = useContext(Plate)
  const w = h * 0.2
  return (
    <g>
      <Cut d={rough([[x - w, y], [x - w * 0.85, y - h * 0.62], [x - w * 0.45, y - h * 0.94], [x + w * 0.2, y - h], [x + w * 0.75, y - h * 0.86], [x + w * 0.95, y - h * 0.4], [x + w * 1.1, y]], true, x, 2)} fill={lit ? '#d8a759' : '#b7b2a6'} edge={4} line={lit && plate ? '#ffb347' : INK} />
      <path d={`M${x + w * 0.3} ${y - 2}L${x + w * 0.2} ${y - h * 0.86}L${x + w * 0.72} ${y - h * 0.82}L${x + w * 0.92} ${y - h * 0.4}L${x + w * 1.02} ${y - 2}Z`} fill={INK} opacity={0.2} />
      <Line d={`M${x - w * 0.5} ${y - h * 0.66}l${w * 0.4} ${h * 0.05}M${x - w * 0.55} ${y - h * 0.34}l${w * 0.3} ${-h * 0.03}`} w={1.6} />
    </g>
  )
}

/** A palmyra palm, base at y. */
export function InkPalm({ x, y, h }: { x: number; y: number; h: number }) {
  const r = h * 0.34
  const top = y - h * 0.74
  const leaf = [-108, -72, -38, -4, 32, 68, 104]
  const leaves = leaf.map((a) => { const g = (a * Math.PI) / 180; const [s, c] = [Math.sin(g), -Math.cos(g)]; return `M${x} ${top}Q${x + s * r * 0.5 - c * r * 0.24} ${top + c * r * 0.5 + s * r * 0.24} ${x + s * r} ${top + c * r}Q${x + s * r * 0.5 + c * r * 0.24} ${top + c * r * 0.5 - s * r * 0.24} ${x} ${top}Z` })
  const w = Math.max(1.6, h * 0.018)
  return (
    <g>
      <Cut d={`M${x - h * 0.045} ${y}Q${x - h * 0.01} ${y - h * 0.4} ${x - h * 0.03} ${top}H${x + h * 0.03}Q${x + h * 0.04} ${y - h * 0.4} ${x + h * 0.055} ${y}Z`} fill="#8b6a4b" w={w} edge={3} />
      {[0.14, 0.28, 0.42, 0.56].map((k) => <Line key={k} d={`M${x - h * 0.03} ${y - h * k}q${h * 0.035} ${h * 0.02} ${h * 0.065} 0`} w={w * 0.8} />)}
      <path d={leaves.join('')} fill={EDGE} stroke={EDGE} strokeWidth={6} strokeLinejoin="round" />
      {leaves.map((d, i) => <Cut key={i} d={d} fill={i % 2 ? '#3e8053' : '#5e9a60'} w={w} />)}
    </g>
  )
}

/** Small sky marks: dots, and yellow four-pointed stars for the larger ones. */
export function InkStar({ x, y, r }: { x: number; y: number; r: number }) {
  if (useContext(Plate)) return <circle cx={x} cy={y} r={r * 0.36} fill="#fff" opacity={0.75} />
  return r < 3.4 ? <circle cx={x} cy={y} r={Math.max(1, r * 0.75)} fill={CHALK} opacity={0.6} /> : <Cut d={spark(x, y, r * 1.75)} fill="#efcf55" w={1.5} edge={1.6} />
}

/** A thing falling from the sky: a flame behind a bright head. */
export function InkMeteor({ from, to, burning, fade }: { from: readonly [number, number]; to: readonly [number, number]; burning: boolean; fade: number }) {
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]]
  const len = Math.hypot(dx, dy)
  if (len < 4) return null
  const [nx, ny] = [(-dy / len) * 11, (dx / len) * 11]
  const d = `M${from[0]} ${from[1]}L${to[0] + nx} ${to[1] + ny}L${to[0] - nx} ${to[1] - ny}Z`
  return (
    <g opacity={fade}>
      <Cut d={d} fill="#d49149" edge={4} />
      <path d={`M${from[0] + dx * 0.35} ${from[1] + dy * 0.35}L${to[0] + nx * 0.5} ${to[1] + ny * 0.5}L${to[0] - nx * 0.5} ${to[1] - ny * 0.5}Z`} fill="#f2dc82" />
      {burning && <Cut d={blob(to[0], to[1], 13, 13, 8, 0.1)} fill="#f0e6b0" />}
    </g>
  )
}

/** Writing on the drawing, tilted a little as if by hand. */
export const Word = ({ x, y, size = 22, tilt = -2, children }: { x: number; y: number; size?: number; tilt?: number; children: ReactNode }) => (
  <text x={x} y={y} fontSize={size} transform={`rotate(${tilt} ${x} ${y})`} textAnchor="middle" fontWeight={800} className="font-display" fill={CHALK}>{children}</text>
)
