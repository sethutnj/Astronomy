import { useId } from 'react'

export type GalaxyType = 'E0' | 'E3' | 'E7' | 'S0' | 'Sa' | 'Sb' | 'Sc' | 'SBa' | 'SBb' | 'SBc' | 'Irr'

/** Simple drawing of a galaxy type in a 100×100 box centred at 0,0. */
export function GalaxyArt({ type }: { type: GalaxyType }) {
  const id = useId()
  const glow = `${id}-g`
  const head = (
    <defs>
      <radialGradient id={glow}>
        <stop offset="0%" stopColor="#fff6e0" />
        <stop offset="45%" stopColor="#ffd9a0" stopOpacity={0.8} />
        <stop offset="100%" stopColor="#ffb36b" stopOpacity={0} />
      </radialGradient>
    </defs>
  )
  if (type.startsWith('E')) {
    const n = Number(type.slice(1))
    return (
      <g>
        {head}
        <ellipse rx={40} ry={40 * (1 - n / 10)} fill={`url(#${glow})`} />
      </g>
    )
  }
  if (type === 'S0') {
    return (
      <g>
        {head}
        <ellipse rx={44} ry={13} fill="#ffd9a0" opacity={0.35} />
        <ellipse rx={24} ry={18} fill={`url(#${glow})`} />
      </g>
    )
  }
  if (type === 'Irr') {
    return (
      <g fill="#a5c8ff">
        {head}
        <ellipse cx={-10} cy={-6} rx={22} ry={14} opacity={0.35} />
        <ellipse cx={12} cy={8} rx={18} ry={11} opacity={0.3} />
        <circle cx={18} cy={-14} r={6} fill="#f9a8d4" opacity={0.6} />
        <circle cx={-20} cy={12} r={5} fill="#f9a8d4" opacity={0.5} />
        <circle cx={0} cy={0} r={9} fill={`url(#${glow})`} />
      </g>
    )
  }
  const barred = type.startsWith('SB')
  const stage = type.slice(-1) as 'a' | 'b' | 'c'
  const bulge = { a: 20, b: 14, c: 8 }[stage]
  const wind = { a: 2.6, b: 1.9, c: 1.3 }[stage]
  const start = barred ? 22 : bulge * 0.8
  const arm = (offset: number) => {
    const pts = Array.from({ length: 40 }, (_, i) => {
      const t = i / 39
      const r = start + t * (46 - start)
      const a = offset + t * wind * Math.PI
      return `${i ? 'L' : 'M'} ${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a) * 0.75).toFixed(1)}`
    })
    return pts.join(' ')
  }
  return (
    <g>
      {head}
      <ellipse rx={46} ry={34} fill="#93b4ff" opacity={0.08} />
      {[0, Math.PI].map((o) => (
        <path key={o} d={arm(o)} fill="none" stroke="#a5c8ff" strokeWidth={stage === 'a' ? 7 : 5} strokeLinecap="round" opacity={0.7} />
      ))}
      {barred && <rect x={-24} y={-5} width={48} height={10} rx={5} fill="#ffe3b3" opacity={0.8} />}
      <circle r={bulge} fill={`url(#${glow})`} />
    </g>
  )
}
