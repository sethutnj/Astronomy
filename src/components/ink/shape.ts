import { createContext } from 'react'
import type { Pt } from '../lowpoly/items'

export const INK = '#17120d'
/** The white edge left round a cut-out drawing. */
export const EDGE = '#ece5d4'
/** Loose lines drawn straight on the slide: light on a dark screen, dark in a bright room. */
export const CHALK = 'var(--color-star)'

/** True inside a concept slide: the same drawings as fine light lines on dark, with no cut-out edge. */
export const Plate = createContext(false)
export const PLATE_LINE = '#d0daf2'
/** A colour toned down for a plate. `share` is how much of it is left, in percent. */
export const toned = (color: string, share = 46) => (color === 'none' ? color : `color-mix(in srgb, ${color} ${share}%, #0c1225)`)

/** Repeatable "random" numbers from 0 to 1, so a drawing is the same every time. */
export const rnd = (n: number) => {
  const v = Math.sin(n * 91.7 + 4.3) * 43758.5453
  return v - Math.floor(v)
}
const f = (v: number) => v.toFixed(1)

/** A closed, slightly uneven round shape, as drawn by hand. */
export function blob(cx: number, cy: number, rx: number, ry = rx, seed = 1, wobble = 0.035) {
  const n = 11
  const p = Array.from({ length: n }, (_, i): Pt => {
    const a = (i / n) * Math.PI * 2
    const k = 1 + (rnd(seed * 13 + i) - 0.5) * 2 * wobble
    return [cx + Math.cos(a) * rx * k * 1.03, cy + Math.sin(a) * ry * k * 1.03]
  })
  const mid = (i: number): Pt => { const [a, b] = [p[i % n], p[(i + 1) % n]]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }
  let d = `M${mid(0).map(f).join(' ')}`
  for (let i = 1; i <= n; i++) d += `Q${p[i % n].map(f).join(' ')} ${mid(i).map(f).join(' ')}`
  return `${d}Z`
}

/** Straight edges drawn freehand: each one bows a little. `sway` is how far, in picture units. */
export function rough(points: readonly Pt[], closed = true, seed = 1, sway = 1.6) {
  let d = `M${points[0].map(f).join(' ')}`
  const last = closed ? points.length : points.length - 1
  for (let i = 0; i < last; i++) {
    const [a, b] = [points[i], points[(i + 1) % points.length]]
    const s = (rnd(seed * 7 + i) - 0.5) * 2 * sway
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    d += `Q${f((a[0] + b[0]) / 2 - ((b[1] - a[1]) / len) * s)} ${f((a[1] + b[1]) / 2 + ((b[0] - a[0]) / len) * s)} ${b.map(f).join(' ')}`
  }
  return closed ? `${d}Z` : d
}

/** Four-pointed star. */
export function spark(x: number, y: number, r: number) {
  const s = r * 0.3
  return `M${f(x)} ${f(y - r)}L${f(x + s)} ${f(y - s)}L${f(x + r)} ${f(y)}L${f(x + s)} ${f(y + s)}L${f(x)} ${f(y + r)}L${f(x - s)} ${f(y + s)}L${f(x - r)} ${f(y)}L${f(x - s)} ${f(y - s)}Z`
}

/** A wedge of a ring; degrees run clockwise from the top. */
export function wedge(r0: number, r1: number, a0: number, a1: number) {
  const p = (r: number, a: number) => `${f(Math.sin((a * Math.PI) / 180) * r)} ${f(-Math.cos((a * Math.PI) / 180) * r)}`
  return `M${p(r0, a0)}L${p(r1, a0)}A${r1} ${r1} 0 0 1 ${p(r1, a1)}L${p(r0, a1)}A${r0} ${r0} 0 0 0 ${p(r0, a0)}Z`
}
