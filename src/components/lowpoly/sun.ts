import { Color, Vector3, type BufferGeometry } from 'three'
import { scatter, triangles } from './earth'
import { fromFaces, mix, rand } from './geometry'
import { around, at, bubbles, RAD } from './sphere'

/** Longitude, latitude, radius in degrees. Spots come in uneven groups, about 10 to 30 degrees from the equator. */
type Spot = readonly [lon: number, lat: number, r: number]
const SPOTS: Spot[] = [
  [24, 15, 1.5], [20.5, 17, 0.8], [18, 15.5, 0.6], // the largest spot leads, nearer the equator
  [-28, -19, 1.1], [-31.5, -21, 0.6],
  [72, -14, 1.3], [68, -16, 0.7],
  [128, 21, 1.4], [124, 23, 0.7],
  [-162, -12, 1.5], [-166, -14, 0.8],
  [-98, 13, 1.2], [-101.5, 15, 0.6],
]
const SMALL_SPOTS: Spot[] = [[26, 16, 2], [-24, -20, 1.5], [128, -18, 2], [-112, 17, 2]]

function build(fine: boolean) {
  const spots = (fine ? SPOTS : SMALL_SPOTS).map(([lon, lat, r]) => ({ c: at(lon, lat), r }))
  const degrees = (a: Vector3, b: Vector3) => a.angleTo(b) / RAD
  const points: Vector3[] = []
  const height = new Map<Vector3, number>()
  const put = (v: Vector3, h: number) => { points.push(v); height.set(v, h) }

  // Spots first: cooler gas, sunk a little below the surface
  for (const s of spots) {
    const ring = (scale: number, h: number, shift: number) => {
      for (let i = 0; i < 9; i++) put(around(s.c, s.r * scale * (1 + (rand(i + s.r * 30 + scale * 7) - 0.5) * 0.16), ((i + shift) / 9) * Math.PI * 2), h)
    }
    ring(1.5, 1.008, 0.5)
    ring(1, 1.002, 0)
    ring(0.55, 0.982, 0.5)
    put(s.c, 0.978)
  }

  // Bubbling cells: bright and high in the middle, darker and lower where the gas sinks again
  const rising = bubbles(scatter(fine ? 130 : 36, 0.9), fine ? 0.2 : 0.38)
  scatter(fine ? 1250 : 230, 0.8).forEach((v) => {
    if (!spots.some((s) => degrees(s.c, v) < s.r * 1.62)) put(v, 0.994 + rising(v) * 0.018)
  })

  const place: number[] = []
  const colours: number[] = []
  const push = (corners: Vector3[], c: Color) => corners.forEach((v) => { place.push(v.x, v.y, v.z); colours.push(c.r, c.g, c.b) })

  triangles(points).forEach((t, i) => {
    const m = t[0].clone().add(t[1]).add(t[2]).normalize()
    const n = rand(i + 11)
    const s = spots.find((k) => degrees(k.c, m) < k.r * 1.42)
    const d = s ? degrees(s.c, m) / s.r : 9
    const up = Math.min(1, Math.max(0, rising(m) * 0.8 + (n - 0.5) * 0.36 + 0.12))
    let c = up < 0.5 ? mix('#f7821b', '#ffb52e', up * 2) : mix('#ffb52e', '#ffe681', up * 2 - 1)
    if (d < 0.52) c = mix('#4b1a10', '#682512', n)
    else if (d < 0.93) c = mix('#b8481a', '#d9641f', n)
    else if (s) c = mix('#ffe681', '#fff6cf', n) // bright patches round the spots
    push(t.map((v) => v.clone().multiplyScalar(height.get(v)!)), c)
  })

  return fromFaces(place, colours)
}

const made = new Map<boolean, BufferGeometry>()
/** The Sun with bubbling cells and tiny sunspots. Small ones are simpler. Built once, then reused. */
export function sunGeometry(detail = 1) {
  const fine = detail >= 2
  const g = made.get(fine) ?? build(fine)
  made.set(fine, g)
  return g
}
