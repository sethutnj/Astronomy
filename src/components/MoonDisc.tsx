import { moonLitPath } from '../lib/svg'

/** The Moon as seen from Earth for a given Sun–Earth–Moon angle (radians). */
export function MoonDisc({ angle, r, cx, cy, tint = '#eceadf' }: { angle: number; r: number; cx: number; cy: number; tint?: string }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <circle r={r} fill="#22232e" />
      <path d={moonLitPath(angle, r)} fill={tint} />
      {/* A few craters for texture */}
      <g fill="rgba(0,0,0,0.12)">
        <circle cx={-r * 0.3} cy={-r * 0.25} r={r * 0.16} />
        <circle cx={r * 0.25} cy={r * 0.3} r={r * 0.12} />
        <circle cx={r * 0.35} cy={-r * 0.35} r={r * 0.08} />
        <circle cx={-r * 0.2} cy={r * 0.45} r={r * 0.07} />
      </g>
      <circle r={r} fill="none" stroke="rgba(255,255,255,0.15)" />
    </g>
  )
}
