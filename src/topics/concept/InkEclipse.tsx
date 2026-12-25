import { useId } from 'react'

/** The Moon's place and size, counted in Sun radii, right and up. */
export type MoonSpot = { x: number; y: number; k: number }

/** The Sun with the Moon covering part of it, as true circles so the covered share is right. The rest of the Moon is a thin dashed line. */
export function InkEclipse({ x, y, r, moon }: { x: number; y: number; r: number; moon?: MoonSpot }) {
  const id = useId()
  return (
    <g>
      <radialGradient id={`${id}g`}><stop offset=".3" stopColor="#ffb347" stopOpacity=".34" /><stop offset="1" stopColor="#ffb347" stopOpacity="0" /></radialGradient>
      <radialGradient id={`${id}d`}><stop offset="0" stopColor="#ffe9b0" /><stop offset=".7" stopColor="#ffcf6b" /><stop offset="1" stopColor="#f3a83c" /></radialGradient>
      <circle cx={x} cy={y} r={r * 2.4} fill={`url(#${id}g)`} />
      {moon && <mask id={id}><circle cx={x} cy={y} r={r + 1} fill="#fff" /><circle cx={x + moon.x * r} cy={y - moon.y * r} r={moon.k * r} fill="#000" /></mask>}
      <circle cx={x} cy={y} r={r} fill={`url(#${id}d)`} mask={moon && `url(#${id})`} />
      {moon && <circle cx={x + moon.x * r} cy={y - moon.y * r} r={moon.k * r} fill="none" stroke="#b4c1de" strokeWidth={1.4} strokeDasharray="3 7" opacity={0.6} />}
    </g>
  )
}
