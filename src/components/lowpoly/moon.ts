import { Color, Vector3, type BufferGeometry } from 'three'
import { scatter, triangles } from './earth'
import { fromFaces, mix, rand } from './geometry'
import { around, at, craterPoints, frame, RAD } from './sphere'

/** Position and radius in degrees: longitude (east is right, as seen from Earth), latitude, radius. */
type Spot = readonly [lon: number, lat: number, r: number]

/** The dark lava plains ("seas"), as overlapping circles at their real places. */
const SEAS: Spot[] = [
  [-16, 34, 18], // Imbrium (Rains)
  [17.5, 27, 11.5], // Serenitatis (Serenity)
  [31, 9, 13], [22, 4, 8], // Tranquillitatis (Tranquillity)
  [59, 17, 7.5], // Crisium (Crises)
  [51, -3, 9], [53, -13, 7], // Fecunditatis (Fertility)
  [34.5, -15, 6], // Nectaris (Nectar)
  [4, 13, 4.5], // Vaporum (Vapours)
  [-32, 57, 5], [-20, 58, 4.5], [-8, 58, 4.5], [4, 57, 4.5], [16, 56, 4.5], [28, 55, 4.5], // Frigoris (Cold)
  [-57, 20, 15], [-50, 4, 13], [-58, 38, 10], [-42, -6, 9], [-32, 7, 9], // Procellarum (Ocean of Storms)
  [-23, -10, 8], [-16, -20, 9.5], // Cognitum and Nubium (Clouds)
  [-38.5, -24, 6.5], // Humorum (Moisture)
  [87, -1, 5], [-93, -19, 5.5], [148, 27, 5], // Smythii, Orientale, and Moscoviense on the far side
]
const FAR_BASIN: Spot = [-169, -53, 32] // South Pole-Aitken: old, wide, only a little darker

/** Well-known craters at their real places, drawn about twice their true width so they show. The first ones appear on small Moons too. */
const CRATERS: Spot[] = [
  [-11, -43, 5], // Tycho
  [-20, 10, 4.6], // Copernicus
  [-14, -60, 5.5], // Clavius
  [61, -25, 4.5], // Petavius
  [26, -12, 3.8], // Theophilus
  [-38, 8, 2.8], // Kepler
  [-47.5, 24, 3], // Aristarchus
  [-9, 51.5, 3.4], // Plato
  [-2, -9, 4.4], // Ptolemaeus
  [-3, -18, 3.4], // Arzachel
  [61, -9, 3.6], // Langrenus
  [-40, -17, 3], // Gassendi
  [-69, -5, 4.5], // Grimaldi
  [17, 50, 3], // Aristoteles
  [6, -31, 4], [14, -41, 4.2], [33, -46, 4], [42, -30, 3.8], [21, -26, 3.2], [24, -64, 4], // southern highlands
  [-37, -43, 3.6], [-55, -44, 4.5], [-60, -26, 3.4], [38, 35, 3.2], [46, 47, 3.6], [57, 32, 3.2],
]
/** Young craters whose bright streaks still show: longitude, latitude, how far the streaks reach. */
const RAYS: Spot[] = [[-11, -43, 46], [-20, 10, 17], [-38, 8, 12]]

const LAND = 1.012
const SEA = 0.984

function build(fine: boolean) {
  const seas = SEAS.map(([lon, lat, r]) => ({ c: at(lon, lat), r: fine ? r : r + 0.8 }))
  const degrees = (a: Vector3, b: Vector3) => a.angleTo(b) / RAD
  const inSea = (v: Vector3) => seas.some((s) => degrees(s.c, v) < s.r)

  type Crater = { c: Vector3; r: number; sea: boolean }
  const craters: Crater[] = (fine ? CRATERS : CRATERS.slice(0, 4)).map(([lon, lat, r]) => {
    const c = at(lon, lat)
    return { c, r: fine ? r : r * 1.6, sea: inSea(c) }
  })
  // Smaller unnamed craters wherever there is free highland; on small Moons, only on the far side
  scatter(fine ? 420 : 40, 1.4).forEach((c, i) => {
    const r = fine ? 1.9 + rand(i + 7) ** 2 * 3.4 : 7
    if ((!fine && c.z > 0) || rand(i + 21) > 0.62) return
    if (seas.some((s) => degrees(s.c, c) < s.r + r * 1.5) || craters.some((k) => degrees(k.c, c) < (k.r + r) * 1.45)) return
    craters.push({ c, r, sea: false })
  })

  const points: Vector3[] = []
  const height = new Map<Vector3, number>()
  // Craters first: a raised rim around a sunken floor
  for (const k of craters) craterPoints(k.c, k.r, k.sea ? SEA : LAND, (v, h) => { points.push(v); height.set(v, h) })
  const inCrater = new Set(points)
  const add = (v: Vector3, min: number, h: number) => {
    if (craters.some((k) => degrees(k.c, v) < k.r * 1.5) || points.some((p) => p.distanceTo(v) < min)) return
    points.push(v)
    height.set(v, h)
  }
  // Shores of the seas, kept a little ragged
  seas.forEach((s, j) => {
    const n = Math.max(6, Math.round((s.r * 6.3) / (fine ? 3.6 : 9)))
    for (let i = 0; i < n; i++) {
      const v = around(s.c, s.r * (1 + (rand(i * 7 + j * 31) - 0.5) * 0.14), (i / n) * Math.PI * 2)
      if (!seas.some((o) => o !== s && degrees(o.c, v) < o.r * 0.97)) add(v, fine ? 0.03 : 0.09, LAND + 0.004)
    }
  })
  scatter(fine ? 1250 : 260, 0.8).forEach((v, i) => add(v, fine ? 0.062 : 0.14, LAND + rand(i + 50) * 0.02))

  const rays = RAYS.map(([lon, lat, reach]) => ({ c: at(lon, lat), reach }))
  /** 0 to 1: how strongly a bright streak crosses this place. */
  const streak = (v: Vector3) =>
    rays.reduce((most, { c, reach }, j) => {
      const d = degrees(c, v)
      if (d > reach) return most
      const [u, w] = frame(c)
      const a = Math.atan2(v.dot(w), v.dot(u))
      const across = Math.abs(Math.sin(a * 4.5 + j + 0.6)) * d * 0.22 // nine streaks, of even width
      return across < 1.5 || d < 8 ? Math.max(most, 1 - (d / reach) * 0.65) : most
    }, 0)

  const basin = at(FAR_BASIN[0], FAR_BASIN[1])
  const faces = triangles(points).map((t, i) => {
    const m = t[0].clone().add(t[1]).add(t[2]).normalize()
    const k = craters.find((c) => degrees(c.c, m) < c.r * 1.3)
    const sea = k ? k.sea : inSea(m)
    const n = rand(i + 3)
    // Bluer lava in the east (Tranquillity), browner in the west
    let c = sea ? mix(mix('#6f6a68', '#5f6878', 0.5 + 0.5 * Math.sin(m.x * 3)).getStyle(), '#4d5160', n * 0.75) : mix('#efece6', '#b4b2b6', n ** 1.4)
    if (!sea && degrees(basin, m) < FAR_BASIN[2]) c.lerp(new Color('#7d7b80'), 0.42)
    if (fine) c.lerp(new Color('#fffdf6'), streak(m) * (sea ? 0.42 : 0.6))
    if (k) {
      const d = degrees(k.c, m) / k.r
      if (d > 0.95) c = c.lerp(new Color('#ffffff'), sea ? 0.4 : 0.3)
      else if (d > 0.6) c = mix('#a5a2a5', '#85838c', n)
      else c = mix('#8f8d94', '#77757f', n)
    }
    return { t, sea, c }
  })

  const place: number[] = []
  const colours: number[] = []
  const push = (corners: Vector3[], c: Color) => corners.forEach((v) => { place.push(v.x, v.y, v.z); colours.push(c.r, c.g, c.b) })
  const high = (v: Vector3) => v.clone().multiplyScalar(height.get(v)!)
  const low = (v: Vector3) => v.clone().multiplyScalar(inCrater.has(v) ? height.get(v)! : SEA)
  const id = new Map(points.map((v, i) => [v, i]))
  const edges = new Set(faces.filter((f) => !f.sea).flatMap(({ t }) => t.map((v, i) => `${id.get(v)} ${id.get(t[(i + 1) % 3])}`)))
  for (const { t, sea, c } of faces) {
    push(t.map(sea ? low : high), c)
    if (sea) continue
    t.forEach((a, i) => {
      const b = t[(i + 1) % 3]
      if (edges.has(`${id.get(b)} ${id.get(a)}`)) return
      const cliff = c.clone().multiplyScalar(0.6) // the edge of a sea: a short cliff
      push([high(a), low(a), low(b)], cliff)
      push([high(a), low(b), high(b)], cliff)
    })
  }

  return fromFaces(place, colours)
}

const made = new Map<boolean, BufferGeometry>()
/** The Moon with its real seas and best-known craters. Small ones are simpler. Built once, then reused. */
export function moonGeometry(detail = 2) {
  const fine = detail >= 3
  const g = made.get(fine) ?? build(fine)
  made.set(fine, g)
  return g
}
