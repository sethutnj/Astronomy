import { Color, OctahedronGeometry, Vector3 } from 'three'
import { mix, rand } from './geometry'
import { BALL, collector, lump, LUMP, type GasShape } from './nebula'

/** Hubble's types, plus our own galaxy from above and exactly edge-on. */
export type GalaxyKind = 'E0' | 'E3' | 'E7' | 'S0' | 'Sa' | 'Sb' | 'Sc' | 'SBa' | 'SBb' | 'SBc' | 'Irr' | 'MilkyWay' | 'MilkyWaySide'

type Spiral = {
  arms: number
  /** How far each arm winds round, in radians. */
  wind: number
  /** Size of the bulge, and half-length of the bar if there is one, in galaxy radii. */
  bulge: number
  bar?: number
  /** Width of the arms, and how many pink star-birth clouds and blue patches they carry. */
  width: number
  clumps: number
  stars: number
}
const SPIRALS: Partial<Record<GalaxyKind, Spiral>> = {
  Sa: { arms: 2, wind: 8.6, bulge: 0.36, width: 0.05, clumps: 3, stars: 150 },
  Sb: { arms: 2, wind: 5.8, bulge: 0.24, width: 0.06, clumps: 9, stars: 170 },
  Sc: { arms: 2, wind: 4, bulge: 0.12, width: 0.085, clumps: 22, stars: 200 },
  SBa: { arms: 2, wind: 6, bulge: 0.25, bar: 0.42, width: 0.05, clumps: 3, stars: 150 },
  SBb: { arms: 2, wind: 4.4, bulge: 0.18, bar: 0.42, width: 0.06, clumps: 9, stars: 170 },
  SBc: { arms: 2, wind: 3, bulge: 0.1, bar: 0.38, width: 0.085, clumps: 20, stars: 200 },
  MilkyWay: { arms: 4, wind: 5, bulge: 0.15, bar: 0.27, width: 0.05, clumps: 34, stars: 900 },
}
/** Flattening of the ellipticals: the number in the name, in tenths. */
const ELLIPTICAL: Partial<Record<GalaxyKind, number>> = { E0: 1, E3: 0.7, E7: 0.32 }

const GEM = new OctahedronGeometry(1, 0).getAttribute('position')

/** Where a galaxy is seen from: 90 looks straight down on the disk, 0 is edge-on. */
export const galaxyPitch = (type: GalaxyKind) => (ELLIPTICAL[type] || type === 'MilkyWaySide' ? 0 : type === 'S0' ? 15 : type === 'Irr' ? 65 : 50)

/** The disk lies flat in x and z, and turns about y with its arms trailing. */
export function buildGalaxy(type: GalaxyKind): GasShape {
  const gas = collector()
  const solid = collector()
  const at = (a: number, r: number, y = 0) => new Vector3(Math.cos(a) * r, y, Math.sin(a) * r)
  const along = (a: number) => new Vector3(-Math.sin(a), 0, Math.cos(a))
  const star = (p: Vector3, size: number, i: number, colour: string) => lump(solid.face, p, size, i, () => new Color(colour), undefined, 1, GEM)
  /** A ball of old yellow stars, densest in the middle. */
  const ball = (radius: number, squash: number, count: number, seed: number, rim = false) => {
    for (let i = 0; i < count; i++) {
      const y = 1 - (2 * (i + 0.5)) / count
      const s = Math.sqrt(1 - y * y)
      // With `rim`, every third one marks a smooth outer edge
      const d = radius * (rim && i % 3 === 0 ? 0.8 : 0.7 * rand(i + seed) ** 1.2)
      const p = new Vector3(Math.cos(i * 2.4) * s, y * squash, Math.sin(i * 2.4) * s).multiplyScalar(d)
      const out = d / radius
      lump(gas.face, p, radius * (0.17 + rand(i + seed + 9) * 0.1), i * 11 + seed, (n) => mix(mix('#fff0cf', '#ffc273', out * 1.3).getStyle(), '#e08a45', n * 0.3 + out * 0.45).multiplyScalar(1 - out * 0.55), undefined, 1, BALL, 0.35 + squash * 0.65)
    }
  }

  const round = ELLIPTICAL[type]
  if (round) {
    ball(1, round, 190, 3, true)
    ball(0.42, round, 30, 200)
    for (let i = 0; i < 150; i++) {
      const y = 1 - (2 * (i + 0.5)) / 150
      const s = Math.sqrt(1 - y * y)
      star(new Vector3(Math.cos(i * 2.4) * s, y * round, Math.sin(i * 2.4) * s).multiplyScalar(0.25 + rand(i) * 0.75), 0.006 + rand(i + 5) * 0.008, i, i % 4 ? '#ffe2b0' : '#ffb27a')
    }
    return { gas: gas.done(), solid: solid.done() }
  }

  if (type === 'MilkyWaySide') {
    // Only this one side is ever seen, so it is built flat, facing the viewer
    const long = new Vector3(1, 0, 0)
    for (let i = 0; i < 120; i++) {
      const x = ((i + rand(i)) / 120 - 0.5) * 1.9
      const thin = 1 - Math.abs(x) * 0.55
      lump(gas.face, new Vector3(x, (rand(i + 3) - 0.5) * 0.02, 0), 0.05 * thin, i * 7, (n) => mix(Math.abs(x) < 0.35 ? '#ffd9a0' : '#9dbcff', Math.abs(x) < 0.35 ? '#e8a868' : '#6f92dd', n), long, 1.9, BALL, 0.45)
      if (i % 2) lump(gas.face, new Vector3(x * 0.98, 0, 0), 0.085 * thin, i * 5, (n) => mix('#4a5788', '#333f6c', n), long, 2, LUMP, 0.6)
      // The dark lane of dust along the middle
      if (Math.abs(x) < 0.86) lump(solid.face, new Vector3(x, (rand(i + 8) - 0.5) * 0.008, 0.2), 0.006 + rand(i + 4) * 0.005, i * 3, (n) => mix('#1c1116', '#3a2420', n), long, 3.2, LUMP, 0.75)
    }
    ball(0.27, 0.68, 90, 11)
    for (let i = 0; i < 420; i++) {
      const x = (rand(i) + rand(i + 900) - 1) * 0.99
      star(new Vector3(x, (rand(i + 30) - 0.5) * (rand(i + 60) < 0.2 ? 0.11 : 0.05), 0.12), 0.0025 + rand(i + 44) ** 3 * 0.005, i, i % 3 ? '#cfe0ff' : '#ffe2b8')
    }
    return { gas: gas.done(), solid: solid.done() }
  }

  if (type === 'S0') {
    ball(0.46, 0.75, 100, 7, true)
    for (let i = 0; i < 70; i++) {
      const [a, r] = [i * 2.4, 0.1 + 0.8 * Math.sqrt(rand(i + 2))]
      lump(gas.face, at(a, r), 0.12 + rand(i) * 0.08, i * 7, (n) => mix('#d9a566', '#9a6a48', n * 0.5 + r * 0.4), along(a), 1.7, LUMP, 0.5)
    }
    for (let i = 0; i < 130; i++) star(at(i * 2.4, 0.2 + 0.78 * Math.sqrt(rand(i + 60)), (rand(i + 7) - 0.5) * 0.05), 0.006 + rand(i) * 0.007, i, i % 3 ? '#ffe2b0' : '#ffc08a')
    return { gas: gas.done(), solid: solid.done() }
  }

  if (type === 'Irr') {
    // Two uneven, off-centre patches with a stubby bar between them
    const patch = (i: number) => (i % 3 ? new Vector3(-0.2, 0, -0.14) : new Vector3(0.32, 0, 0.24))
    for (let i = 0; i < 74; i++) {
      const p = patch(i).add(at(i * 2.4, 0.5 * rand(i + 4) ** 0.8 * (1 + 0.35 * Math.sin(i * 2.4 * 2 + 1)), (rand(i) - 0.5) * 0.14))
      lump(gas.face, p, 0.09 + rand(i + 8) * 0.12, i * 13, (n) => mix(i % 4 ? '#6f9dff' : '#c9d8ff', '#3f62c8', n), along(i), 1.4, LUMP, 0.5)
    }
    for (let i = 0; i < 15; i++) lump(gas.face, at(i * 2.1, 0.22 + rand(i + 40) * 0.46), 0.05 + rand(i) * 0.05, i, (n) => mix('#ff6a9c', '#ff9ec0', n), undefined, 1, BALL, 0.7)
    for (let i = 0; i < 12; i++) lump(gas.face, new Vector3((rand(i) - 0.5) * 0.5, 0, (rand(i + 9) - 0.5) * 0.16 + rand(i) * 0.1), 0.09, i * 3, (n) => mix('#ffe9c4', '#ffca8a', n), undefined, 1, LUMP, 0.5)
    for (let i = 0; i < 150; i++) star(patch(i).add(at(i * 2.4, rand(i + 30) * 0.68, (rand(i) - 0.5) * 0.12)), 0.006 + rand(i + 2) * 0.009, i, ['#ffffff', '#cfe0ff', '#9dbdff'][i % 3])
    return { gas: gas.done(), solid: solid.done() }
  }

  const { arms, wind, bulge, bar = 0, width, clumps, stars } = SPIRALS[type]!
  const start = bar || bulge * 0.75
  /** A place `t` (0 to 1) along an arm. Real arms open steadily, so the radius grows by the same share each step. */
  const arm = (k: number, t: number) => ({ a: (k / arms) * Math.PI * 2 + t * wind, r: start * (0.97 / start) ** t })

  // Faint disk between the arms
  for (let i = 0; i < 80; i++) {
    const [a, r] = [i * 2.4, 0.2 + 0.6 * Math.sqrt(rand(i + 1))]
    lump(gas.face, at(a, r), 0.13 + rand(i) * 0.08, i * 7, (n) => mix(r < 0.45 ? '#6b5346' : '#27355f', '#1c2648', n), along(a), 1.6, LUMP, 0.12)
  }
  const steps = Math.round((wind * 9) / Math.sqrt(arms / 2)) + 16
  for (let k = 0; k < arms; k++)
    for (let i = 0; i < steps; i++) {
      const t = (i + rand(i + k * 50) * 0.8) / steps
      const { a, r } = arm(k, t)
      const minor = arms > 2 && k % 2 ? 0.75 : 1 // two of the Milky Way's four arms are weaker
      const wide = width * (0.75 + r * 0.7) * minor
      const p = at(a, r + (rand(i * 3 + k) - 0.5) * width * 0.6, (rand(i + 9) - 0.5) * 0.012)
      lump(gas.face, p, wide * (0.85 + rand(i + 4) * 0.5), i * 17 + k * 99, (n) => mix(mix('#ffdcae', '#7fa8ff', Math.min(1, (r - 0.15) * 2.2)).getStyle(), r > 0.4 ? '#b9d2ff' : '#ffc78a', n * 0.7), along(a), 2.1, LUMP, 0.35)
      // Dark dust along the inner edge of the arm
      if (i % 2 && r > bulge * 1.05 && t < 0.9)
        lump(solid.face, at(a + 0.02, r - wide * 1.05, 0.004), wide * 0.23, i * 5 + k, (n) => mix('#1d1218', '#38211f', n), along(a), 4.2, LUMP, 0.28)
    }
  for (let i = 0; i < clumps; i++) {
    const { a, r } = arm(i % arms, 0.16 + 0.8 * rand(i + 70))
    lump(gas.face, at(a, r + (rand(i) - 0.5) * width, 0.008), width * (0.32 + rand(i + 12) * 0.35), i * 3, (n) => mix('#ff5f93', '#ff9dbd', n), undefined, 1, BALL, 0.5)
  }
  if (type === 'MilkyWay')
    // The Orion Spur: the short piece of arm that holds the Sun
    for (let i = 0; i < 9; i++) lump(gas.face, at(Math.PI * 0.75 - 0.24 + i * 0.06, 0.505 + i * 0.006), 0.034, i * 9, (n) => mix('#7fa8ff', '#c4d8ff', n), along(Math.PI * 0.75), 1.9, LUMP, 0.35)
  if (bar)
    for (let i = 0; i < 26; i++) lump(gas.face, new Vector3((i / 25 - 0.5) * 2 * bar, 0, (rand(i) - 0.5) * bar * 0.14), bar * (0.15 + rand(i + 3) * 0.1), i * 7, (n) => mix('#ffe6b8', '#f0a860', n), new Vector3(1, 0, 0), 1.6, LUMP, 0.5)
  ball(bulge, 0.72, 34, 11)

  const small = arms > 2 ? 0.55 : 1
  for (let i = 0; i < stars; i++) {
    const free = i % 3 === 0
    const { a, r } = free ? { a: i * 2.4, r: 0.1 + 0.88 * Math.sqrt(rand(i + 3)) } : arm(i % arms, rand(i + 20))
    const p = at(a + (rand(i) - 0.5) * 0.12, r + (free ? 0 : (rand(i + 6) - 0.5) * width * 2.2), (rand(i + 8) - 0.5) * 0.035)
    star(p, (0.005 + rand(i + 44) ** 3 * 0.011) * small, i, free || r < 0.35 ? (i % 2 ? '#ffe2b8' : '#ffd09a') : ['#ffffff', '#cfe0ff', '#a9c6ff'][i % 3])
  }
  return { gas: gas.done(), solid: solid.done() }
}

const made = new Map<GalaxyKind, GasShape>()
/** A galaxy of glowing low-poly gas with stars in it. Built once, then reused. */
export function galaxyShape(type: GalaxyKind) {
  const shape = made.get(type) ?? buildGalaxy(type)
  made.set(type, shape)
  return shape
}
