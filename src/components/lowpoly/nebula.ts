import { Color, IcosahedronGeometry, Vector3, type BufferGeometry } from 'three'
import { scatter } from './earth'
import { fromFaces, mix, rand } from './geometry'

/** Collects triangles, each with one flat colour. */
export function collector() {
  const place: number[] = []
  const colours: number[] = []
  const face = (corners: readonly Vector3[], c: Color) => corners.forEach((v) => { place.push(v.x, v.y, v.z); colours.push(c.r, c.g, c.b) })
  return { face, done: () => fromFaces(place, colours) }
}
type Face = ReturnType<typeof collector>['face']

export const BALL = new IcosahedronGeometry(1, 1).getAttribute('position')
export const LUMP = new IcosahedronGeometry(1, 0).getAttribute('position')

/** An uneven, stretched lump. `long` is the direction it is drawn out in, by `stretch` times; `flat` squashes its height. */
export function lump(face: Face, at: Vector3, size: number, seed: number, colour: (n: number) => Color, long?: Vector3, stretch = 1, shape = BALL, flat = 1) {
  const corner = (i: number) => {
    const v = new Vector3().fromBufferAttribute(shape, i)
    // Corners shared by triangles get the same push, so the lump stays closed
    v.multiplyScalar(size * (0.72 + 0.56 * rand(Math.round(v.x * 40) * 3 + Math.round(v.y * 40) * 7 + Math.round(v.z * 40) * 13 + seed)))
    if (long) v.addScaledVector(long, v.dot(long) * (stretch - 1))
    v.y *= flat
    return v.add(at)
  }
  for (let i = 0; i < shape.count; i += 3) face([corner(i), corner(i + 1), corner(i + 2)], colour(rand(i + seed * 3)))
}

/** A spike of gas or debris: wide at `from`, pointed at both ends. */
function shard(face: Face, from: Vector3, to: Vector3, width: number, a: Color, b: Color) {
  const way = to.clone().sub(from).normalize()
  const u = new Vector3(0.3, 1, 0.2).cross(way).normalize()
  const w = way.clone().cross(u)
  const waist = from.clone().lerp(to, 0.3)
  const ring = [0, 1, 2].map((k) => waist.clone().addScaledVector(u, Math.cos(k * 2.094) * width).addScaledVector(w, Math.sin(k * 2.094) * width))
  for (let k = 0; k < 3; k++) {
    face([from, ring[(k + 1) % 3], ring[k]], a)
    face([ring[k], ring[(k + 1) % 3], to], b)
  }
}

/** `gas` glows and is see-through; `solid` is dust, stars or debris that can hide what is behind it. */
export type GasShape = { gas: BufferGeometry; solid: BufferGeometry }

/**
 * A star-forming nebula: oxygen glows blue-green near the hot young stars in the middle, hydrogen red and pink
 * further out, one side is starlight reflected blue from dust, and dark pillars of dust stand in front.
 */
function birthCloud(pillars: boolean): GasShape {
  const gas = collector()
  const solid = collector()
  scatter(92, 1.6).forEach((v, i) => {
    const around = Math.atan2(v.y, v.x)
    const lobe = 0.94 + 0.17 * Math.sin(around * 2 + 0.7) + 0.13 * Math.sin(around * 5 + 2)
    const far = 0.2 + 0.58 * rand(i + 5) ** 0.6
    const at = new Vector3(v.x * 1.12, v.y * 0.82, v.z * 0.7).multiplyScalar(far * lobe).clampLength(0, 0.68)
    const hue: [string, string] = v.x > 0.35 && v.y > 0 && far > 0.4 ? ['#4f8dff', '#7a5cff'] : far < 0.42 ? ['#46d9d2', '#7fb6ff'] : far < 0.62 ? ['#ff4f7e', '#ff8650'] : ['#d8365f', '#8b3fc4']
    const drift = new Vector3(-v.y, v.x, v.z * 0.4).normalize()
    lump(gas.face, at, 0.1 + rand(i + 60) * 0.13, i * 17, (n) => mix(hue[0], hue[1], n), drift, 1.2 + rand(i + 30) * 0.8)
  })
  if (pillars)
    for (const [x, z, top, wide, lean] of [[-0.3, 0.34, 0.14, 0.11, 0.1], [-0.06, 0.42, -0.06, 0.085, 0.06], [0.2, 0.36, -0.2, 0.075, -0.05]]) {
      const steps = 7
      for (let i = 0; i < steps; i++) {
        const f = i / (steps - 1)
        const at = new Vector3(x + lean * f + (rand(i + x * 90) - 0.5) * 0.045, -0.74 + (top + 0.74) * f, z)
        // The tips face the stars and are lit; the rest is dark dust
        lump(solid.face, at, wide * (1.35 - f * 0.65), i * 31 + x * 100, (n) => mix(mix('#2a1722', '#4a2530', n).getStyle(), '#e59a5e', f ** 4 * (0.25 + n * 0.6)), new Vector3(lean, 1, 0).normalize(), 1.7, LUMP)
      }
    }
  scatter(26, 2).forEach((v, i) => {
    const near = i % 2 === 0
    if (near && !pillars) return // a protostar goes here instead
    lump(solid.face, v.clone().multiplyScalar(near ? 0.08 + rand(i) * 0.16 : 0.4 + rand(i) * 0.45), near ? 0.012 + rand(i + 9) * 0.012 : 0.008 + rand(i + 9) * 0.01, i, () => new Color(near ? '#f2f7ff' : i % 3 ? '#ffffff' : '#ffe0b8'), undefined, 1, LUMP)
  })
  return { gas: gas.done(), solid: solid.done() }
}

/** A planetary nebula, like the Ring or the Helix, seen along its axis (y): blue-green inside, red outside, with fine threads. */
function ringCloud(): GasShape {
  const gas = collector()
  const solid = collector()
  const at = (a: number, r: number, y: number) => new Vector3(Math.cos(a) * r, y, Math.sin(a) * r)
  const layer = (count: number, r: number, spread: number, size: number, a: string, b: string, seed: number) => {
    for (let i = 0; i < count; i++) {
      const turn = ((i + rand(i + seed) * 0.7) / count) * Math.PI * 2
      const p = at(turn, r + (rand(i * 3 + seed) - 0.5) * spread, (rand(i * 7 + seed) - 0.5) * 0.34)
      lump(gas.face, p, size * (0.75 + rand(i + seed * 2) * 0.5), i * 13 + seed, (n) => mix(a, b, n), new Vector3(-Math.sin(turn), 0, Math.cos(turn)), 1.7)
    }
  }
  layer(9, 0.18, 0.16, 0.17, '#2b6fd6', '#3aa6e8', 3)
  layer(22, 0.42, 0.1, 0.125, '#35d8c6', '#58c4f2', 40)
  layer(26, 0.57, 0.08, 0.115, '#ffb25c', '#ff7a4a', 80)
  layer(28, 0.69, 0.1, 0.105, '#ff4f5e', '#d83a7c', 120)
  for (let i = 0; i < 64; i++) {
    const turn = ((i + rand(i) * 0.8) / 64) * Math.PI * 2
    const y = (rand(i + 200) - 0.5) * 0.3
    shard(gas.face, at(turn, 0.62, y), at(turn + (rand(i + 90) - 0.5) * 0.1, 0.8 + rand(i + 300) * 0.19, y * 1.4), 0.024, new Color('#ff6a55'), new Color('#b8306a'))
    // Knots of thicker gas at the inner edge, each with its head towards the star
    if (i % 2) lump(solid.face, at(turn, 0.36 + rand(i + 400) * 0.07, y * 0.8), 0.011, i, () => new Color('#a6eee0'), at(turn, 1, 0), 3, LUMP)
  }
  return { gas: gas.done(), solid: solid.done() }
}

/** An exploding star: shells of different elements thrown out unevenly, with bright debris running ahead. */
function explosion(): GasShape {
  const gas = collector()
  const solid = collector()
  // One-sided and clumpy, as real explosions are
  const push = (v: Vector3) => 1 + 0.16 * Math.sin(v.x * 4 + v.y * 3) + 0.12 * Math.sin(v.z * 5 - v.x * 2 + 1)
  scatter(70, 1.5).forEach((v, i) => {
    const out = (0.4 + 0.16 * rand(i + 3)) * push(v)
    lump(gas.face, v.clone().multiplyScalar(out), 0.12 + rand(i + 40) * 0.09, i * 19, (n) => mix('#ffb03a', '#ff5a24', n), v, 1.5)
  })
  scatter(84, 1.6).forEach((v, i) => {
    const out = (0.64 + 0.14 * rand(i + 8)) * push(v)
    const hue: [string, string] = i % 5 === 0 ? ['#4fc3ff', '#5a7dff'] : i % 5 === 1 ? ['#c05bff', '#ff4f9a'] : ['#ff4a2a', '#d42a4a']
    lump(gas.face, v.clone().multiplyScalar(out), 0.075 + rand(i + 70) * 0.075, i * 23, (n) => mix(hue[0], hue[1], n), v, 1.3)
  })
  scatter(150, 2).forEach((v, i) => {
    const start = (0.3 + rand(i) * 0.25) * push(v)
    const end = start + (0.16 + 0.42 * rand(i + 500) ** 2) * push(v)
    shard(i % 3 ? gas.face : solid.face, v.clone().multiplyScalar(start), v.clone().multiplyScalar(Math.min(end, 1.04)), 0.012 + rand(i + 9) * 0.016, new Color('#fff0b8'), mix('#ffc45a', '#ff8a3a', rand(i + 77)))
    if (i % 2) lump(solid.face, v.clone().multiplyScalar(Math.min(1.05, end + 0.05 + rand(i + 60) * 0.1)), 0.008 + rand(i + 61) * 0.012, i, (n) => mix('#ffe9a8', '#ff8a3a', n), undefined, 1, LUMP)
  })
  return { gas: gas.done(), solid: solid.done() }
}

const MAKE = { birth: () => birthCloud(true), cocoon: () => birthCloud(false), ring: ringCloud, explosion }
export type GasKind = keyof typeof MAKE
const made = new Map<GasKind, GasShape>()
/** The shape of a nebula or explosion. Built once, then reused. */
export function gasShape(kind: GasKind) {
  const shape = made.get(kind) ?? MAKE[kind]()
  made.set(kind, shape)
  return shape
}
