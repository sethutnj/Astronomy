import type { GalaxyKind } from '../../components/lowpoly/galaxy'
import { seeded } from '../stars/physics'

/** The picture, in the units used by the lens equation. */
export const W = 570
export const H = 300
/** The sky behind reaches this many times wider than the picture, so bent light has something to come from. */
export const REACH = 1.6
export const SKY = '#04050d'

export type FieldGalaxy = { x: number; y: number; r: number; type: GalaxyKind; pitch: number; turn: number; roll: number; tint: string }

const TYPES: GalaxyKind[] = ['Sb', 'E3', 'SBb', 'Sc', 'E0', 'Sa', 'SBc', 'S0', 'Irr', 'E7', 'SBa']
const isGolden = (t: GalaxyKind) => t[0] === 'E' || t === 'S0'

/** A made-up field of far galaxies. The first sits exactly in the middle, to make a ring when the lens lines up. */
export const GALAXIES: FieldGalaxy[] = (() => {
  const rnd = seeded(3)
  const list: FieldGalaxy[] = [{ x: W / 2, y: H / 2, r: 15, type: 'Sc', pitch: 68, turn: 20, roll: 25, tint: '#60a5fa' }]
  const add = (count: number, small: number, large: number, gap: number) => {
    for (let made = 0, tries = 0; made < count && tries < count * 40; tries++) {
      const r = small + rnd() ** 1.6 * (large - small)
      const x = W / 2 + (rnd() - 0.5) * W * REACH * 0.96
      const y = H / 2 + (rnd() - 0.5) * H * REACH * 0.96
      if (list.some((g) => Math.hypot(g.x - x, g.y - y) < (g.r + r) * gap)) continue
      const type = TYPES[made % TYPES.length]
      list.push({ x, y, r, type, pitch: isGolden(type) ? 0 : 20 + rnd() * 65, turn: rnd() * 360, roll: rnd() * 180, tint: isGolden(type) ? '#fcd59a' : '#93b4f5' })
      made++
    }
  }
  add(47, 9, 22, 1.05)
  add(82, 2.2, 5, 1)
  return list
})()

export const STARS = (() => {
  const rnd = seeded(8)
  return Array.from({ length: 500 }, () => ({ x: W / 2 + (rnd() - 0.5) * W * REACH, y: H / 2 + (rnd() - 0.5) * H * REACH, r: 0.35 + rnd() ** 4 * 0.9, tint: ['#ffffff', '#cfe0ff', '#ffe2b8'][Math.floor(rnd() * 3)] }))
})()
