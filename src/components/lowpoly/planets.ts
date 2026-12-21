import { Color, Vector3, type BufferGeometry } from 'three'
import { earthGeometry, scatter, triangles } from './earth'
import { fromFaces, mix, rand } from './geometry'
import { at, craterPoints, RAD } from './sphere'

export type PlanetId = 'mercury' | 'venus' | 'earth' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune'

/**
 * How each planet stands and turns. `tilt` is its real axial tilt, leaning right;
 * a negative `speed` is Venus's backward spin (Uranus turns backwards because it is tipped past 90 degrees).
 * `start` turns a well-known feature to the front.
 */
export const POSE: Record<PlanetId, { tilt: number; pitch: number; speed: number; start: number }> = {
  mercury: { tilt: 0, pitch: 8, speed: 0.12, start: 0 },
  venus: { tilt: -2.6, pitch: 8, speed: -0.1, start: 0 },
  earth: { tilt: -23.4, pitch: 14, speed: 0.35, start: -150 },
  mars: { tilt: -25.2, pitch: 8, speed: 0.33, start: 78 },
  jupiter: { tilt: -3.1, pitch: 6, speed: 0.45, start: -20 },
  saturn: { tilt: -26.7, pitch: 17, speed: 0.45, start: 0 },
  uranus: { tilt: -97.8, pitch: 20, speed: 0.4, start: 0 },
  neptune: { tilt: -28.3, pitch: 8, speed: 0.4, start: 0 },
}

/** A patch: longitude, latitude, half-width and half-height, in degrees. */
type Patch = readonly [lon: number, lat: number, w: number, h: number]
/** 1 on the patch's edge, less inside. */
const within = (lon: number, lat: number, [a, b, w, h]: Patch) => {
  const d = ((lon - a + 540) % 360) - 180
  return Math.hypot((d * Math.cos(lat * RAD)) / w, (lat - b) / h)
}

type Put = (v: Vector3, height?: number) => void
type Look = {
  /** Places corners along the edges of features, so the triangles follow them. */
  mark?: (put: Put, fine: boolean) => void
  /** Colour of a face; `n` is a random number from 0 to 1. */
  colour: (lon: number, lat: number, n: number) => Color
  /** How uneven the ground is. */
  rough: number
  /** Height divided by width: fast spinners are flattened. */
  squash?: number
  /** Inner radius, outer radius and colours of each ring. */
  rings?: readonly (readonly [number, number, string, string])[]
}

const edgeOf = (put: Put, [lon, lat, w, h]: Patch, fine: boolean, height = 1, scale = 1, ragged = 0) => {
  const n = Math.max(6, Math.round((w + h) * (fine ? 0.75 : 0.32)))
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const s = scale * (1 + (rand(i * 5 + lon) - 0.5) * ragged)
    put(at(lon + (Math.cos(a) * w * s) / Math.cos(lat * RAD), lat + Math.sin(a) * h * s), height)
  }
}

/** Bands of cloud, from the south pole up: the latitude each one ends at, and two shades. */
type Band = readonly [top: number, a: string, b: string]
const bandAt = (bands: readonly Band[], lat: number, n: number) => {
  const [, a, b] = bands.find(([top]) => lat < top) ?? bands[bands.length - 1]
  return mix(a, b, n)
}
const markBands = (put: Put, bands: readonly Band[], fine: boolean) => {
  for (const [top] of bands.slice(0, -1)) {
    const n = Math.max(6, Math.round(Math.cos(top * RAD) * (fine ? 64 : 24)))
    for (let i = 0; i < n; i++) put(at(((i + rand(top + i) * 0.4) / n) * 360, top + (rand(i * 3 + top) - 0.5) * (fine ? 1.4 : 0)))
  }
}

// Mercury -----------------------------------------------------------------
const CALORIS: Patch = [-32, 30, 17, 17]
const MERCURY_CRATERS = scatter(190, 1.7)
  .map((c, i) => ({ c, r: 1.9 + rand(i + 4) ** 3 * 3.6 }))
  .filter(({ c }, i) => rand(i + 60) < 0.66 && c.angleTo(at(CALORIS[0], CALORIS[1])) / RAD > 24)
const MERCURY_FRESH = [at(20, -12), at(-60, -32), at(120, 25), at(-140, -8)]

// Mars --------------------------------------------------------------------
const MARS_DARK: Patch[] = [
  [69, 11, 7, 9], [66, 1, 9, 6], // Syrtis Major
  [15, -11, 14, 5], [40, -13, 14, 6], [-2, -5, 6, 5], [-20, -14, 9, 9], // Sinus Sabaeus to Margaritifer
  [-30, 45, 17, 11], // Mare Acidalium
  [-38, -29, 14, 9], [-85, -27, 6, 5], // Mare Erythraeum, Solis Lacus
  [-62, -33, 14, 6], [-100, -40, 16, 6], [-52, -21, 7, 5], [-72, -23, 6, 4], // southern dark belt
  [-130, -34, 17, 7], [-158, -32, 15, 8], [165, -25, 15, 8], [138, -20, 14, 8], [108, -16, 14, 8], // southern seas
  [105, 48, 17, 9], // Utopia
]
const HELLAS: Patch = [70, -42, 11, 9]
const VOLCANOES: Patch[] = [[-134, 18, 6.5, 6.5], [-104, 11, 3.8, 3.8], [-113, 1, 3.8, 3.8], [-120, -9, 4, 4]] // Olympus Mons and the Tharsis three
const CANYON: readonly (readonly [number, number])[] = [[-94, -6], [-85, -7.5], [-76, -9.5], [-67, -11], [-58, -13], [-49, -14], [-41, -13]] // Valles Marineris
const canyonLat = (lon: number) => {
  const i = CANYON.findIndex(([a], k) => k < CANYON.length - 1 && lon >= a && lon <= CANYON[k + 1][0])
  return i < 0 ? 999 : CANYON[i][1] + ((lon - CANYON[i][0]) / (CANYON[i + 1][0] - CANYON[i][0])) * (CANYON[i + 1][1] - CANYON[i][1])
}

// The giants --------------------------------------------------------------
const JUPITER: Band[] = [
  [-58, '#9c8b7e', '#84766d'], [-45, '#cdb69c', '#b89d81'], [-36, '#a67c5c', '#8f6549'], [-22, '#f3e6d0', '#e0cbab'],
  [-8, '#b06a42', '#8f4f30'], [7, '#f7ecd6', '#e8d3b0'], [18, '#a75c36', '#874526'], [27, '#f0e0c5', '#dcc29b'],
  [34, '#bb8d66', '#a27350'], [48, '#dcc8ab', '#c4a985'], [90, '#97897e', '#807269'],
]
const RED_SPOT: Patch = [0, -22, 12, 7]
const JUPITER_OVALS: Patch[] = [[-34, -38, 3.4, 2.6], [-48, -38, 3, 2.4], [70, -38, 3.4, 2.6], [150, 22, 4, 2.6]]
const SATURN: Band[] = [
  [-60, '#b9a57e', '#a48f68'], [-38, '#d9c393', '#c8ae79'], [-20, '#ecd9a8', '#dcc48b'], [-8, '#d3b173', '#c39d5f'],
  [9, '#f6e8bf', '#ead5a0'], [22, '#dcbd80', '#caa768'], [40, '#efdcab', '#dfc78f'], [58, '#d2b67c', '#bfa069'], [77, '#c5b088', '#b19a70'], [90, '#9a8a62', '#87774f'],
]
const URANUS: Band[] = [[-20, '#86cfda', '#76c0ce'], [25, '#97dbe2', '#86cfd9'], [55, '#aee6ea', '#9bdce2'], [90, '#d8f6f6', '#c2eef0']]
const NEPTUNE: Band[] = [[-55, '#4a7ad0', '#3c69bd'], [-25, '#5c93e6', '#4b80d6'], [15, '#6aa3ee', '#5a90e2'], [45, '#5589dd', '#4677cb'], [90, '#4672c4', '#3a62b1']]
const DARK_SPOT: Patch = [0, -20, 12, 6]
const NEPTUNE_CLOUDS: Patch[] = [[-3, -30, 10, 2], [42, -38, 9, 2], [-60, 24, 10, 2], [120, 28, 9, 2], [165, -34, 10, 2]]

const LOOKS: Record<Exclude<PlanetId, 'earth'>, Look> = {
  mercury: {
    rough: 0.024,
    mark(put, fine) {
      for (const { c, r } of fine ? MERCURY_CRATERS : MERCURY_CRATERS.slice(0, 26)) craterPoints(c, fine ? r : r * 2, 1, put)
      edgeOf(put, CALORIS, fine, 1.012, 1, 0.3)
    },
    colour(lon, lat, n) {
      const v = at(lon, lat)
      let c = mix('#b9b0a6', '#857c75', n ** 0.8)
      if (within(lon, lat, CALORIS) < 1) c = mix('#c9b79f', '#a8957d', n)
      const crater = MERCURY_CRATERS.find((k) => k.c.angleTo(v) / RAD < k.r * 1.15)
      if (crater) c = crater.c.angleTo(v) / RAD > crater.r * 0.9 ? mix('#d2cbc3', '#b6aea6', n) : mix('#8d857e', '#79716b', n)
      const fresh = Math.min(...MERCURY_FRESH.map((f) => f.angleTo(v) / RAD))
      return fresh < 15 && rand(n * 999) > fresh / 17 ? c.lerp(new Color('#f3efe9'), 0.55) : c
    },
  },
  venus: {
    rough: 0.008,
    // Thick cloud: broad streaks swept back from the equator
    colour(lon, lat, n) {
      const wave = Math.sin((Math.abs(lat) * 3.4 + lon * 1.1) * RAD * 1.8) + 0.45 * Math.sin((lat * 5 - lon * 0.6) * RAD)
      return mix(mix('#fbf0cd', '#e2b768', 0.5 + wave * 0.34).getStyle(), '#c99349', n * 0.28)
    },
  },
  mars: {
    rough: 0.02,
    mark(put, fine) {
      for (const v of fine ? VOLCANOES : VOLCANOES.slice(0, 1)) {
        const big = v[2] > 5
        edgeOf(put, v, fine, 1.004)
        edgeOf(put, v, fine, big ? 1.045 : 1.03, 0.42)
        put(at(v[0], v[1]), big ? 1.036 : 1.022)
      }
      if (fine)
        for (let lon = -94; lon <= -41; lon += 4.4) {
          const lat = canyonLat(lon)
          put(at(lon, lat), 0.965)
          put(at(lon, lat + 2.3), 1.012)
          put(at(lon, lat - 2.3), 1.012)
        }
      edgeOf(put, HELLAS, fine, 1)
      edgeOf(put, HELLAS, fine, 0.978, 0.55)
      for (const lat of [72, -76]) for (let i = 0; i < (fine ? 14 : 7); i++) put(at((i / (fine ? 14 : 7)) * 360, lat + (rand(i + lat) - 0.5) * 4), 1.014)
      for (const d of MARS_DARK) edgeOf(put, d, fine, 1.002, 1, 0.5)
    },
    colour(lon, lat, n) {
      if (lat > 72 || lat < -76) return mix('#ffffff', '#e3dcea', n)
      if (Math.abs(lat - canyonLat(lon)) < 1.7) return mix('#6d2a1b', '#582014', n)
      const v = VOLCANOES.find((p) => within(lon, lat, p) < 1)
      if (v) return within(lon, lat, v) < 0.42 ? mix('#a4502f', '#8d4027', n) : mix('#eca06c', '#d5814f', n)
      if (within(lon, lat, HELLAS) < 1) return mix('#f0b887', '#e0a06c', n)
      if (MARS_DARK.some((d) => within(lon, lat, d) < 1)) return mix('#86473a', '#663331', n)
      return mix('#e58652', '#bf5630', n ** 0.9)
    },
  },
  jupiter: {
    rough: 0.006,
    squash: 0.935,
    mark(put, fine) {
      edgeOf(put, RED_SPOT, fine, 1.012)
      put(at(RED_SPOT[0], RED_SPOT[1]), 1.026)
      edgeOf(put, RED_SPOT, fine, 1.002, 1.35)
      if (fine) for (const o of JUPITER_OVALS) { edgeOf(put, o, true, 1.004); put(at(o[0], o[1]), 1.014) }
      markBands(put, JUPITER, fine)
    },
    colour(lon, lat, n) {
      const spot = within(lon, lat, RED_SPOT)
      if (spot < 0.98) return mix('#d9623a', '#b8432a', n)
      if (spot < 1.3) return mix('#fbf1df', '#ecdabd', n)
      if (JUPITER_OVALS.some((o) => within(lon, lat, o) < 1)) return mix('#fffaf0', '#f1e6d3', n)
      return bandAt(JUPITER, lat, n)
    },
  },
  saturn: {
    rough: 0.005,
    squash: 0.902,
    mark(put, fine) {
      for (let i = 0; i < 6; i++) put(at(i * 60, 77)) // the real six-sided cloud pattern at the north pole
      markBands(put, SATURN.slice(0, -1), fine)
    },
    colour: (_lon, lat, n) => bandAt(SATURN, lat, n),
    // The C, B and A rings, with the dark Cassini gap before the last
    rings: [[1.24, 1.52, '#7d705a', '#6a5f4e'], [1.53, 1.94, '#efdfb8', '#cfbb8d'], [2.03, 2.27, '#c7b58f', '#ab9a76']],
  },
  uranus: {
    rough: 0.004,
    squash: 0.977,
    mark: (put, fine) => markBands(put, URANUS, fine),
    colour: (_lon, lat, n) => bandAt(URANUS, lat, n),
    rings: [[1.98, 2.02, '#6f8d98', '#5f7b87']],
  },
  neptune: {
    rough: 0.006,
    squash: 0.983,
    mark(put, fine) {
      edgeOf(put, DARK_SPOT, fine, 0.994)
      if (fine) for (const c of NEPTUNE_CLOUDS) { edgeOf(put, c, true, 1.004); put(at(c[0], c[1]), 1.012) }
      markBands(put, NEPTUNE, fine)
    },
    colour(lon, lat, n) {
      if (within(lon, lat, DARK_SPOT) < 1) return mix('#2f56a6', '#264892', n)
      if (NEPTUNE_CLOUDS.some((c) => within(lon, lat, c) < 1)) return mix('#f4f9ff', '#d3e4fb', n)
      return bandAt(NEPTUNE, lat, n)
    },
  },
}

function build(id: Exclude<PlanetId, 'earth'>, fine: boolean) {
  const { mark, colour, rough, squash = 1, rings = [] } = LOOKS[id]
  const points: Vector3[] = []
  const height = new Map<Vector3, number>()
  const add = (v: Vector3, h: number, gap: number) => {
    if (points.some((p) => p.distanceTo(v) < gap)) return
    points.push(v)
    height.set(v, h)
  }
  mark?.((v, h = 1) => add(v, h, fine ? 0.018 : 0.07), fine)
  scatter(fine ? 900 : 170, 0.75).forEach((v, i) => add(v, 1 + (rand(i + 70) - 0.4) * rough, fine ? 0.066 : 0.17))

  const place: number[] = []
  const colours: number[] = []
  const push = (corners: Vector3[], c: Color) => corners.forEach((v) => { place.push(v.x, v.y, v.z); colours.push(c.r, c.g, c.b) })
  triangles(points).forEach((t, i) => {
    const m = t[0].clone().add(t[1]).add(t[2]).normalize()
    const c = colour(Math.atan2(m.x, m.z) / RAD, Math.asin(m.y) / RAD, rand(i + 5))
    push(t.map((v) => { const p = v.clone().multiplyScalar(height.get(v)!); p.y *= squash; return p }), c)
  })

  const n = fine ? 44 : 20
  const spot = (r: number, i: number) => new Vector3(Math.cos((i / n) * Math.PI * 2) * r, 0, Math.sin((i / n) * Math.PI * 2) * r)
  // Uranus's rings are far too thin to show on a small planet
  for (const [r0, r1, a, b] of fine || id === 'saturn' ? rings : [])
    for (let i = 0; i < n; i++) {
      const [p, q, r, s] = [spot(r0, i), spot(r1, i), spot(r1, i + 1), spot(r0, i + 1)]
      const [c, d] = [mix(a, b, rand(i + r0 * 50)), mix(a, b, rand(i + r1 * 90))]
      push([p, q, r], c); push([p, r, q], c) // both sides
      push([p, r, s], d); push([p, s, r], d)
    }

  return fromFaces(place, colours)
}

const made = new Map<string, BufferGeometry>()
/** A planet with its own bands, storms, craters and rings. Small ones are simpler. Built once, then reused. */
export function planetGeometry(id: PlanetId, detail = 1) {
  if (id === 'earth') return earthGeometry(detail)
  const fine = detail >= 2
  const key = `${id} ${fine}`
  const g = made.get(key) ?? build(id, fine)
  made.set(key, g)
  return g
}
