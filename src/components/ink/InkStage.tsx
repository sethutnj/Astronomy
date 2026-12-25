import { Fragment, type ReactNode } from 'react'
import type { Item, ViewBox } from '../lowpoly/items'
import { Cut, InkEarth, InkMeteor, InkMoon, InkPalm, InkPlanet, InkStar, InkStone, InkSun, Line } from './Ink'
import { blob, EDGE, INK, rnd, rough, wedge } from './shape'

type Props = {
  viewBox: ViewBox
  /** What the picture shows, for screen readers. */
  label: string
  items: Item[]
  className?: string
  /** Labels, lines and click areas on top. Called with false: the objects are already drawn. */
  children?: (flat: boolean) => ReactNode
}

function Ground({ horizon, view: [x, y, w, h] }: { horizon: number; view: ViewBox }) {
  const bottom = y + h + 10
  const top = Array.from({ length: 17 }, (_, i) => [x - 10 + ((w + 20) * i) / 16, horizon + (rnd(i + 3) - 0.5) * 5] as const)
  return (
    <g>
      <path d={`${rough(top, false, 2, 2)}L${x + w + 10} ${bottom}L${x - 10} ${bottom}Z`} fill="#695746" />
      <Line d={rough(top, false, 2, 2)} color={EDGE} />
      {Array.from({ length: 26 }, (_, i) => {
        const [a, b] = [x + rnd(i + 50) * w, horizon + 12 + rnd(i + 90) * (bottom - horizon - 22)]
        return <Line key={i} d={`M${a} ${b}q${6 + rnd(i) * 8} -3 ${12 + rnd(i) * 14} 0`} w={1.4} color="#4a3b2e" />
      })}
    </g>
  )
}

/** An outline of a place, with its hills. */
export function Land({ outline, hills }: Extract<Item, { k: 'land' }>) {
  return (
    <g>
      <Cut d={rough(outline, true, 6, 3)} fill="#4d7250" w={3} edge={4} />
      {hills.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <Cut d="M-36 8Q-24 -20 -14 -24Q-4 -18 2 -8Q10 -20 17 -18Q28 -8 36 8Z" fill="#a08057" w={2} />
          <Line d="M-14 -24l4 12M17 -18l2 9" w={1.5} />
        </g>
      ))}
    </g>
  )
}

function Draw({ item, view, rays }: { item: Item; view: ViewBox; rays: boolean }) {
  switch (item.k) {
    case 'sun': return <InkSun x={item.x} y={item.y} r={item.r} rays={rays} />
    case 'moon': return <InkMoon x={item.x} y={item.y} r={item.r} />
    case 'earth': return <InkEarth x={item.x} y={item.y} r={item.r} />
    case 'planet': return <InkPlanet id={item.id} x={item.x} y={item.y} r={item.r} />
    case 'ball': return <Cut d={blob(item.x, item.y, item.r, item.r, 3)} fill={item.color} w={Math.max(2, item.r * 0.09)} edge={item.r * 0.12} />
    case 'gem': return <Cut d={rough([[item.x, item.y - item.r], [item.x + item.r, item.y], [item.x, item.y + item.r], [item.x - item.r, item.y]], true, 2, 1)} fill={item.color} edge={2.5} />
    case 'stars': return <>{item.pts.map(([x, y, r], i) => <InkStar key={i} x={x} y={y} r={r} />)}</>
    case 'stone': return <InkStone x={item.x} y={item.y} h={item.h} lit={item.lit} />
    case 'palm': return <InkPalm x={item.x} y={item.y} h={item.h} />
    case 'ground': return <Ground horizon={item.horizon} view={view} />
    case 'rod': return <><Line d={`M${item.from.join(' ')}L${item.to.join(' ')}`} w={item.r * 2 + 3.6} /><Line d={`M${item.from.join(' ')}L${item.to.join(' ')}`} w={item.r * 2} color={item.color} /></>
    case 'shadow': return Math.abs(item.x2 - item.x1) < 1 ? null : <path d={`M${item.x1} ${item.y - 2}L${item.x2} ${item.y + 2}L${item.x2} ${item.y + 9}L${item.x1} ${item.y + 7}Z`} fill={INK} opacity={0.75} />
    case 'meteor': return <InkMeteor from={item.from} to={item.to} burning={item.burning} fade={item.fade} />
    case 'box': return item.w < 1 ? null : <Cut d={rough([[item.x, item.y], [item.x + item.w, item.y], [item.x + item.w, item.y + item.h], [item.x, item.y + item.h]], true, 3, 1.4)} fill={item.color} />
    case 'wedge': return <Cut d={wedge(item.r0, item.r1, item.a0, item.a1)} fill={item.color} w={item.raised ? 3 : 1.6} line={item.raised ? EDGE : '#5b6396'} />
    case 'disc': return <Cut d={blob(0, 0, item.r, item.r, 2, 0.006)} fill={item.color} w={1.6} line="#5b6396" />
    case 'land': return <Land {...item} />
    default: return null
  }
}

/** A picture in ink and flat colour, like cut-outs stuck on the slide. Takes the same list of things as Stage3D. */
export function InkStage({ viewBox, label, items, className = '', children }: Props) {
  // Rays belong to a Sun in the sky; on a wheel or a line of dates they would cross the words.
  const rays = items.some((i) => i.k === 'ground')
  return (
    <svg viewBox={viewBox.join(' ')} className={`block ${className}`} role="img" aria-label={label} data-view="ink" data-words={rays || items.some((i) => i.k === 'land') ? 'edge' : undefined}>
      {items.map((item, i) => <Fragment key={i}><Draw item={item} view={viewBox} rays={rays} /></Fragment>)}
      {children?.(false)}
    </svg>
  )
}
