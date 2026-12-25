import { BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, IcosahedronGeometry, Vector3 } from 'three'
import { fromFaces, rand } from './geometry'
import type { Pt } from './items'

/** How far below the eye's level the ground lies. */
const DROP = 260
/** Low sun from the left, so slopes and craters show. */
const SUN = new Vector3(-0.66, 0.5, 0.5).normalize()

type Crater = { x: number; z: number; r: number; fresh: boolean }
export type Spot = readonly [x: number, y: number, r: number]

const smooth = (t: number) => t * t * (3 - 2 * t)
const step = (a: number, b: number, v: number) => smooth(Math.max(0, Math.min(1, (v - a) / (b - a))))

/** Gentle random swells: `size` is the distance between them. From -1 to 1. */
function swell(x: number, z: number, size: number, seed: number) {
  const [u, v] = [x / size, z / size]
  const [i, j] = [Math.floor(u), Math.floor(v)]
  const [a, b] = [smooth(u - i), smooth(v - j)]
  const at = (m: number, n: number) => rand(m * 57 + n * 131 + seed) * 2 - 1
  return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b
}

/** The Moon's ground as seen from `eye`: heights, places and the finished surface. */
export function makeMoonland({ width, skyline, foot, eye, distance, craters, keep }: {
  width: number
  skyline: number
  foot: number
  eye: { x: number; y: number }
  distance: number
  craters: readonly Spot[]
  /** Picture points that small random craters stay away from. */
  keep: readonly Pt[]
}) {
  /** Size correction at picture height y: things there are this much larger in the scene than on the picture. */
  const scale = (y: number) => DROP / (eye.y + y)
  const spot = (x: number, y: number) => ({ x: eye.x + (x - eye.x) * scale(y), z: distance * (1 - scale(y)) })

  const holes: Crater[] = craters.map(([x, y, r]) => ({ ...spot(x, y), r: r * scale(y), fresh: false }))
  for (let i = 0; i < 150; i++) {
    const [x, y] = [rand(i + 900) * width, skyline + 6 + (foot - skyline - 6) * rand(i + 400) ** 1.7]
    const c = { ...spot(x, y), r: 5 + rand(i + 70) ** 3 * 26, fresh: rand(i + 33) > 0.72 }
    const clear = (p: { x: number; z: number }, gap: number) => Math.hypot(p.x - c.x, p.z - c.z) > gap
    if (holes.every((h) => clear(h, (h.r + c.r) * 1.35)) && keep.every(([a, b]) => clear(spot(a, b), c.r + 40))) holes.push(c)
  }

  const height = (x: number, z: number) => {
    let h = swell(x, z, 420, 3) * 9 + swell(x, z, 150, 11) * 3 + swell(x, z, 48, 29) * 0.7
    for (const c of holes) {
      const d = Math.hypot(x - c.x, z - c.z) / c.r
      if (d > 2.4) continue
      // A round bowl, a soft rim, and a slope of thrown-out dust that fades away
      h += d < 1 ? c.r * (-0.2 + 0.29 * smooth(d) * d) : c.r * 0.09 * (1 - step(1, 2.4, d))
    }
    return h
  }

  function surface() {
    const rows = 150
    const cols = Math.round(Math.min(240, Math.max(70, width / 6.5)))
    const across = cols + 1
    const place = new Float32Array(across * (rows + 1) * 3)
    const tone = new Float32Array(place.length)
    const index: number[] = []
    // Broad low mountains standing along the skyline
    const range = (x: number) => 9 + 6 * Math.sin(x / 97 + 0.5) + 4 * Math.sin(x / 41) + 1.6 * Math.sin(x / 17 + 2)
    for (let j = 0; j <= rows; j++) for (let i = 0; i < across; i++) {
      const x = -30 + ((width + 60) * i) / cols
      const y = skyline + (foot - skyline) * (j / rows) ** 1.45
      const p = spot(x, y)
      const n = (j * across + i) * 3
      place[n] = p.x
      place[n + 1] = height(p.x, p.z) * (1 - 0.6 * (1 - step(0, 0.2, j / rows))) + range(x) * scale(y) * (1 - step(0, 0.17, j / rows))
      place[n + 2] = p.z
      if (j < rows && i < cols) {
        const a = j * across + i
        index.push(a, a + across, a + 1, a + 1, a + across, a + across + 1)
      }
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(place, 3))
    g.setIndex(index)
    g.computeVertexNormals()
    const normals = g.getAttribute('normal')
    const [plain, dark, pale] = ['#74747a', '#5c5c64', '#a2a2a6'].map((c) => new Color(c))
    const c = new Color()
    const normal = new Vector3()
    for (let v = 0; v < place.length / 3; v++) {
      const [x, z] = [place[v * 3], place[v * 3 + 2]]
      c.copy(plain).lerp(dark, 0.5 + 0.5 * swell(x, z, 330, 71)).lerp(pale, 0.1 * (0.5 + 0.5 * swell(x, z, 70, 5)))
      for (const h of holes) {
        const d = Math.hypot(x - h.x, z - h.z) / h.r
        if (h.fresh && d < 2.6) c.lerp(pale, 0.55 * (1 - step(0.5, 2.6, d)))
        else if (d < 1) c.lerp(dark, 0.45 * (1 - step(0.55, 1, d)))
      }
      const light = 0.04 + 1.62 * Math.max(0, normal.fromBufferAttribute(normals, v).dot(SUN)) ** 1.35
      c.multiplyScalar(light).toArray(tone, v * 3)
    }
    g.setAttribute('color', new BufferAttribute(tone, 3))
    return g
  }

  /** A closed route over the ground through picture points. */
  const route = (points: readonly Pt[]) => new CatmullRomCurve3(points.map(([x, y]) => { const p = spot(x, y); return new Vector3(p.x, 0, p.z) }), true, 'centripetal')

  /** Two wheel tracks along a route, `gap` apart. */
  function tracks(curve: CatmullRomCurve3, gap: number, wide: number) {
    const n = 420
    const place: number[] = []
    const index: number[] = []
    for (const side of [-1, 1]) {
      const first = place.length / 3
      for (let i = 0; i <= n; i++) {
        const u = curve.closed ? (i / n) % 1 : i / n
        const p = curve.getPointAt(u)
        const t = curve.getTangentAt(u)
        for (const edge of [-0.5, 0.5]) {
          const off = (side * gap) / 2 + edge * wide
          const [x, z] = [p.x - t.z * off, p.z + t.x * off]
          place.push(x, height(x, z) + 0.9, z)
        }
        if (i < n) { const a = first + i * 2; index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) }
      }
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(place), 3))
    g.setIndex(index)
    return g
  }

  /** Rocks with their shadows: the given boulders, others lying round the craters, and a few strewn about. None within `avoid`. */
  function rocks(boulders: readonly Spot[], avoid: readonly { x: number; z: number; r: number }[], clear?: readonly [number, number, number, number]) {
    type Rock = { x: number; z: number; r: number }
    const laid: Rock[] = []
    const lay = (rock: Rock) => {
      const free = (o: Rock, gap: number) => Math.hypot(o.x - rock.x, o.z - rock.z) > o.r + rock.r * gap
      if (avoid.every((o) => free(o, 1.3)) && laid.every((o) => free(o, 0.8))) laid.push(rock)
    }
    const open = (x: number, y: number) => !clear || x < clear[0] || x > clear[2] || y < clear[1] || y > clear[3]
    for (const [x, y, r] of boulders) if (open(x - r, y - r)) lay({ ...spot(x, y), r: r * scale(y) })
    craters.forEach(([cx, cy, cr], q) => {
      const c = holes[q]
      for (let i = 0; i < 9; i++) {
        const n = q * 40 + i + 2000
        const [a, d] = [rand(n) * Math.PI * 2, c.r * (1.05 + rand(n + 11) ** 1.6 * 0.9)]
        if (open(cx + (Math.cos(a) * d * cr) / c.r, cy)) lay({ x: c.x + Math.cos(a) * d, z: c.z + Math.sin(a) * d, r: 2.2 + rand(n + 23) ** 3 * 9 })
      }
    })
    for (let i = 0; i < 130; i++) {
      const [x, y] = [rand(i + 3100) * width, skyline + 10 + (foot - skyline - 10) * rand(i + 3400) ** 1.5]
      if (open(x, y)) lay({ ...spot(x, y), r: 1.8 + rand(i + 3700) ** 4 * 8 })
    }

    const [place, tone, shade]: number[][] = [[], [], []]
    const [pale, dark] = [new Color('#9b9ba1'), new Color('#6d6d74')]
    const [a, b, c, normal, colour] = [new Vector3(), new Vector3(), new Vector3(), new Vector3(), new Color()]
    const ball = new IcosahedronGeometry(1, 1).getAttribute('position')
    laid.forEach(({ x, z, r }, q) => {
      const ground = height(x, z)
      const [wide, tall, turn] = [0.95 + rand(q + 7) * 0.4, 0.62 + rand(q + 19) * 0.3, rand(q + 3) * 6]
      const corner = (i: number, to: Vector3) => {
        to.fromBufferAttribute(ball, i)
        // The same corner gets the same dent in every face that shares it
        const dent = 0.8 + 0.34 * rand(Math.round(to.x * 50) * 3 + Math.round(to.y * 50) * 7 + Math.round(to.z * 50) * 13 + q * 17)
        const [u, v] = [to.x * wide * dent, to.z * dent]
        return to.set(x + (u * Math.cos(turn) - v * Math.sin(turn)) * r, ground + (to.y * tall * dent + 0.3) * r, z + (u * Math.sin(turn) + v * Math.cos(turn)) * r)
      }
      const own = rand(q + 31)
      for (let i = 0; i < ball.count; i += 3) {
        corner(i, a); corner(i + 1, b); corner(i + 2, c)
        for (const p of [a, b, c]) place.push(p.x, p.y, p.z)
        normal.subVectors(b, a).cross(c.clone().sub(a)).normalize()
        colour.copy(dark).lerp(pale, own).multiplyScalar(0.12 + 1.25 * Math.max(0, normal.dot(SUN)))
        for (let k = 0; k < 3; k++) tone.push(colour.r, colour.g, colour.b)
      }
      // Shadow stretching away from the sun
      const edge = (i: number) => {
        const t = (i / 12) * Math.PI * 2
        const [u, v] = [x + r * (0.75 + Math.cos(t) * 1.55), z + r * (-0.35 + Math.sin(t) * 0.85)]
        return [u, height(u, v) + 0.7, v]
      }
      const middle = [x + r * 0.75, height(x + r * 0.75, z - r * 0.35) + 0.7, z - r * 0.35]
      for (let i = 0; i < 12; i++) shade.push(...middle, ...edge(i + 1), ...edge(i))
    })
    const shadows = new BufferGeometry()
    shadows.setAttribute('position', new BufferAttribute(new Float32Array(shade), 3))
    return { rocks: fromFaces(place, tone), shadows }
  }

  /** The place seen at (x, y) on the picture, `k` times as far away as the picture itself. */
  const sky = (x: number, y: number, k: number) => [eye.x + (x - eye.x) * k, DROP - (eye.y + y) * k, distance * (1 - k)] as const

  return { base: eye.y - DROP, scale, spot, sky, height, surface, route, tracks, rocks }
}
