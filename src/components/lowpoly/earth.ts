import { Color, Vector3, type BufferGeometry } from 'three'
import { ConvexHull } from 'three/examples/jsm/math/ConvexHull.js'
import { fromFaces, inside, mix, rand } from './geometry'
import type { Pt } from './items'

/** Coastlines as longitude, latitude. Simplified by hand: right for a low-poly globe, not for navigation. */
const LAND: Pt[][] = [
  // Africa, with Sinai
  [[-17, 15], [-16.5, 21], [-13, 27.5], [-9.5, 31], [-6, 35.5], [0, 36], [10, 37.2], [11, 33.5], [15, 32.3], [20, 31], [23, 32.7], [29, 31], [32.5, 31.2], [34.6, 31.4], [35, 29.4], [34.2, 27.8], [32.8, 29.5], [35.5, 24], [37.3, 20.5], [39.5, 15.5], [43, 12], [44.5, 10.5], [51, 11.8], [48, 5], [43, -0.5], [39.5, -5], [40.6, -14.5], [35, -20], [35.4, -24], [32.6, -26.5], [31, -30], [27, -33.6], [20, -34.7], [18.3, -33.5], [15, -26.5], [11.8, -17.5], [13.7, -11], [12, -5.5], [9, -0.5], [9.6, 4], [5.5, 4.4], [1, 6], [-4, 5.2], [-8, 4.5], [-13, 8.5]],
  // Europe and Asia
  [[-9, 37], [-9.3, 43], [-1.5, 43.5], [-1.2, 46], [-4.5, 48.4], [1.5, 50.5], [5, 53.3], [8.5, 54], [8.2, 57], [10.5, 57.5], [11, 54.5], [18.5, 54.7], [21.2, 57], [24, 59.2], [29.5, 60], [23, 60], [21.5, 62.5], [25, 65.5], [22, 65.5], [17.3, 61.5], [17, 58], [14.3, 55.5], [11.2, 59], [7, 58], [5, 61], [12, 66.5], [19, 70], [28, 71], [41, 67], [35, 64.5], [44, 66.5], [46, 68.3], [60, 69.5], [68, 69], [73, 72.5], [87, 75], [104, 77.5], [113, 74], [130, 71.5], [140, 73], [160, 70], [180, 69], [190, 66], [179, 62.5], [170, 60], [163, 58], [162, 55], [156.7, 51], [156, 57], [163, 62], [155, 59.3], [143, 59.3], [135.5, 54.5], [141, 52], [140, 47.5], [132, 43], [127.5, 39.5], [129.3, 36], [126.4, 34.5], [126, 38], [121.5, 39], [118, 39], [122.3, 37], [119.3, 35], [122, 31], [121.5, 28], [117, 23.5], [110.5, 21.2], [108, 21.5], [105.8, 19], [109.2, 13], [106.8, 10.4], [105, 9], [102.5, 12], [100.5, 13.3], [99.3, 9.5], [103.5, 1.5], [101, 3], [98.3, 8], [97.5, 16.5], [94.3, 16], [91.5, 22.5], [87, 21.3], [82.3, 16.6], [80.2, 13.5], [79.8, 10.3], [77.5, 8.1], [76, 10.5], [74.5, 14.5], [72.8, 19.5], [72.6, 21.5], [70.3, 20.9], [69, 22.3], [67, 24.8], [61.5, 25.1], [57, 26.8], [51.5, 27.9], [48.5, 30], [50.5, 25.5], [52, 24.1], [56.2, 26], [59.7, 22.4], [55.2, 17.5], [52, 15.6], [45, 12.8], [43, 13.5], [42.5, 16.5], [39, 21.3], [35, 28], [34.3, 31.3], [36, 36.5], [30.5, 36.5], [27, 37], [26.5, 40], [31.5, 41.3], [38, 41], [41.5, 42], [37, 45], [39, 47.2], [33.5, 46], [30.5, 46], [28, 43.5], [28.5, 41.3], [24, 40.7], [23.5, 38], [21.7, 36.8], [19.5, 41.5], [13.7, 45.5], [12.4, 44], [16, 41.8], [18.4, 40], [16, 38], [12.5, 41.5], [8.9, 44.4], [4, 43.4], [0, 40], [-2, 36.9], [-5.6, 36.1]],
  // North America
  [[-168, 65.7], [-166, 68.3], [-156.5, 71.2], [-141, 69.7], [-128, 70], [-115, 68], [-100, 68], [-94, 71.5], [-85, 69.5], [-87, 64.5], [-94.5, 60], [-92, 57], [-82.5, 55.2], [-80, 51.3], [-79, 55], [-77.5, 60], [-73, 62.3], [-65, 59.5], [-61, 56], [-56, 52], [-65, 49.5], [-65, 47], [-61, 45.6], [-66.5, 44.5], [-70.3, 42.5], [-74, 40], [-76, 35.5], [-81.3, 31], [-80.2, 25.5], [-82.7, 28.5], [-84.5, 30], [-90, 29.3], [-97, 27.8], [-97.6, 22.5], [-95, 18.5], [-91, 18.7], [-90, 21], [-87, 21.2], [-88.5, 16], [-83.4, 15], [-83.5, 10.5], [-80, 9], [-77.5, 8.2], [-80.5, 7.3], [-85.7, 10], [-91.5, 14], [-96, 15.8], [-105, 19.8], [-106, 23.3], [-112.5, 29.5], [-114.7, 31.5], [-111.5, 26], [-110, 23], [-114.5, 28], [-117.3, 33], [-121.8, 36.6], [-124.3, 40.5], [-124, 47], [-130, 54.5], [-139, 59.7], [-150, 60], [-158, 56.5], [-157.5, 59], [-165, 61.5], [-161, 64.5]],
  // South America
  [[-77.5, 8.2], [-72, 12], [-62, 10.5], [-52, 5], [-50, 0], [-44, -2.5], [-35.3, -5.5], [-35.2, -9], [-39, -13.5], [-40, -20], [-42, -23], [-48.5, -26], [-53.5, -33.8], [-58, -34.5], [-57, -38], [-62.2, -39], [-65, -42], [-66, -46], [-69, -51], [-66, -55], [-72.5, -53], [-75.3, -48], [-73.7, -40], [-71.5, -30], [-70.3, -19], [-76, -14], [-81, -6], [-80.3, -1.5], [-77.5, 4]],
  // Australia and Tasmania
  [[114, -22], [113.7, -26], [115.7, -32], [118, -35], [124, -33], [131, -31.5], [136, -34.8], [140.5, -38], [146.5, -39], [150, -37], [153, -30], [153, -25], [146.3, -19], [145.3, -15], [142.5, -11], [141, -17], [136, -15], [136.5, -12], [131, -12], [126, -14], [122, -18]],
  [[144.7, -40.8], [148.3, -40.9], [147, -43.5]],
  // Greenland and the Canadian islands
  [[-73, 78.2], [-60, 82], [-32, 83.5], [-18, 80], [-22, 72], [-32, 68], [-43, 60], [-51, 64], [-54, 70], [-60, 76]],
  [[-80, 73.5], [-68, 70], [-62, 66.5], [-66, 62], [-73, 65], [-78, 70]],
  [[-115, 73], [-102, 73], [-103, 69], [-116, 69.5]],
  [[-90, 76.5], [-78, 76.5], [-64, 82], [-85, 81.5]],
  // Madagascar, Sri Lanka, Great Britain, Ireland, Iceland, Japan
  [[49.3, -12.2], [50.2, -16], [47.2, -25], [44, -24.5], [43.5, -21.5], [44.5, -16.5]],
  [[80, 9.7], [81.9, 7.5], [80.6, 5.9], [79.8, 7.5]],
  [[-5.5, 50], [1.3, 51.2], [0.3, 53.5], [-2, 56], [-2, 57.7], [-5, 58.5], [-5.5, 56], [-3, 54], [-5, 52]],
  [[-10, 51.7], [-6.3, 52.3], [-6, 54.8], [-9.8, 54]],
  [[-24, 65.5], [-18.5, 63.4], [-13.7, 65], [-16, 66.4]],
  [[130, 31.5], [131.5, 34.5], [136.5, 37], [140, 41], [141.5, 45.3], [145.3, 43.5], [141.8, 39], [140.5, 35.5], [135.7, 33.6]],
  // Sumatra, Java, Borneo, Sulawesi, Philippines, New Guinea, New Zealand, Cuba
  [[95.3, 5.5], [98.5, 3.7], [103.5, -1], [105.8, -5.7], [102, -4]],
  [[105.3, -6.6], [110.5, -6.5], [114.5, -7.8], [114.3, -8.7], [108, -7.8]],
  [[109, 1.5], [113, 3.3], [117, 7], [119, 5], [117.5, 0.8], [116, -3.8], [110.3, -2.8]],
  [[119.5, -5.5], [119, -2.5], [120, 0.8], [125, 1.5], [121.5, -0.8], [123, -4.5]],
  [[120.3, 16], [121, 18.5], [122.3, 18.4], [124.5, 12.5], [126.4, 8], [124, 6.5], [122.5, 10]],
  [[131, -0.8], [138, -1.7], [145, -4.3], [150.5, -10.5], [144, -7.8], [138, -8.3], [133, -4]],
  [[173, -34.5], [178.4, -37.7], [175.3, -41.5], [174, -39]],
  [[173, -40.7], [171, -44.5], [168.5, -46.6], [166.6, -45.8], [171.5, -41.8]],
  [[-84.8, 22], [-80, 23.1], [-74.3, 20.2], [-77.5, 19.9]],
]
const CASPIAN: Pt[] = [[50, 46], [53, 45.5], [54, 40], [52.5, 36.8], [49.5, 38], [49.5, 42.5]]

/** Edge of Antarctica (south) and of the Arctic sea ice (north) at each longitude. */
const southEdge = (lon: number) => -70 + 4 * Math.sin(((lon - 20) * Math.PI) / 180) + 1.8 * Math.sin((lon * Math.PI) / 36)
const northEdge = (lon: number) => 84 + 1.5 * Math.sin((lon * Math.PI) / 60)

const onSphere = ([lon, lat]: Pt) => {
  const [a, b] = [(lon * Math.PI) / 180, (lat * Math.PI) / 180]
  return new Vector3(Math.cos(b) * Math.cos(a), Math.sin(b), -Math.cos(b) * Math.sin(a))
}
const toPlace = (v: Vector3): Pt => [(Math.atan2(-v.z, v.x) * 180) / Math.PI, (Math.asin(v.y / v.length()) * 180) / Math.PI]

function isLand([lon, lat]: Pt) {
  if (lat < southEdge(lon) || lat > northEdge(lon)) return true
  if (inside([lon, lat], CASPIAN)) return false
  return LAND.some((c) => inside([lon, lat], c) || inside([lon + 360, lat], c))
}

/** Natural colours: snow, desert, dry grassland and forest. */
function landColour([lon, lat]: Pt, n: number) {
  const within = (w: number, e: number, s: number, t: number) => lon > w && lon < e && lat > s && lat < t
  const greenland = within(-73, -17, 59, 84) && lat > 60 + Math.max(0, (-50 - lon) * 0.75)
  if (lat < -60 || lat > 80 || greenland) return mix('#ffffff', '#cfd3ec', n)
  if (within(76, 101, 29, 36)) return mix('#fff6ea', '#e3d2cf', n) // Himalaya and Tibet
  if (lat > 62 + n * 5) return mix('#f6e9ea', '#bdb1d6', n)
  if (within(-18, 36, 16, 34) || within(34, 60, 13, 32)) return mix('#e6b873', '#c08a50', n) // Sahara and Arabia
  if (within(44, 76, 24, 45)) return mix('#edc365', '#cf9a4a', n) // Iran, Thar, Central Asia
  if (within(76, 116, 36, 46)) return mix('#f3d355', '#dfae45', n) // Gobi
  if (within(118, 143, -31, -18)) return mix('#efc04e', '#d68a3e', n) // Australian outback
  if (within(-120, -102, 24, 42) || within(-73, -66, -52, -16) || within(12, 25, -31, -18)) return mix('#ddb563', '#b98a48', n)
  if (lat > 50) return mix('#6fae4a', '#4a8a3f', n)
  if (Math.abs(lat) < 12) return mix('#4fae3c', '#2f7d33', n) // rainforest
  return mix('#8fcf46', '#53a038', n)
}

/** Points spread evenly over the ball, then nudged so the triangles come out uneven. */
export function scatter(count: number, nudge: number) {
  const step = Math.sqrt((4 * Math.PI) / count)
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count
    const [a, s] = [i * 2.399963, Math.sqrt(1 - y * y)]
    const j = (k: number) => (rand(i * 3 + k) - 0.5) * step * nudge
    return new Vector3(Math.cos(a) * s + j(0), y + j(1), Math.sin(a) * s + j(2)).normalize()
  })
}

/** Joins points on a ball into triangles, as uneven as the points themselves. */
export function triangles(points: Vector3[]) {
  return new ConvexHull().setFromPoints(points).faces.map((f) => {
    const e = f.edge
    return [e.prev.head().point, e.head().point, e.next.head().point] as [Vector3, Vector3, Vector3]
  })
}

function build(fine: boolean) {
  const coastStep = fine ? 3 : 7
  const gap = ((fine ? 1.3 : 5) * Math.PI) / 180
  const points: Vector3[] = []
  const coast = new Set<Vector3>()
  const add = (v: Vector3, min: number, shore: boolean) => {
    if (points.some((p) => p.distanceTo(v) < min)) return
    points.push(v)
    if (shore) coast.add(v)
  }
  for (const line of [...LAND, CASPIAN])
    line.forEach((from, i) => {
      const [a, b] = [onSphere(from), onSphere(line[(i + 1) % line.length])]
      const n = Math.max(1, Math.ceil((a.angleTo(b) * 180) / Math.PI / coastStep))
      for (let k = 0; k < n; k++) add(a.clone().lerp(b, k / n).normalize(), gap, true)
    })
  for (let lon = -180; lon < 180; lon += fine ? 9 : 20) {
    add(onSphere([lon, southEdge(lon)]), gap, true)
    if (lon % (fine ? 27 : 60) === 0) add(onSphere([lon, northEdge(lon)]), gap, true)
  }
  for (const v of scatter(fine ? 1100 : 330, 0.75)) add(v, fine ? 0.058 : 0.12, false)

  const at: number[] = []
  const colours: number[] = []
  const push = (corners: Vector3[], c: Color) => corners.forEach((v) => { at.push(v.x, v.y, v.z); colours.push(c.r, c.g, c.b) })
  const middle = (t: Vector3[]) => t[0].clone().add(t[1]).add(t[2]).divideScalar(3)

  // A smooth sea of large facets, drifting from blue to teal
  triangles(scatter(fine ? 420 : 150, 0.7)).forEach((t, i) => {
    const m = middle(t).normalize()
    const teal = 0.5 + 0.5 * Math.sin(m.x * 2.1 - m.z * 1.7 + m.y * 1.3)
    push(t, mix('#2583e6', '#1c9fae', teal).lerp(new Color('#0f4f9c'), rand(i + 9) * 0.38))
  })

  // The land stands on top of it like a slab, higher and rougher inland
  const height = new Map(points.map((v, i) => [v, coast.has(v) ? 1.022 : 1.028 + rand(i + 50) * 0.024]))
  const top = (v: Vector3) => v.clone().multiplyScalar(height.get(v) ?? 1.022)
  const land = triangles(points).filter((t) => isLand(toPlace(middle(t))))
  const id = new Map(points.map((v, i) => [v, i]))
  const edges = new Set(land.flatMap((t) => t.map((v, i) => `${id.get(v)} ${id.get(t[(i + 1) % 3])}`)))
  land.forEach((t, i) => {
    const c = landColour(toPlace(middle(t)), rand(i + 3))
    push(t.map(top), c)
    t.forEach((a, k) => {
      const b = t[(k + 1) % 3]
      if (edges.has(`${id.get(b)} ${id.get(a)}`)) return // not a shore: land continues
      const [a0, b0] = [a.clone().multiplyScalar(0.955), b.clone().multiplyScalar(0.955)]
      const cliff = c.clone().multiplyScalar(0.62)
      push([top(a), a0, b0], cliff)
      push([top(a), b0, top(b)], cliff)
    })
  })

  return fromFaces(at, colours)
}

const made = new Map<boolean, BufferGeometry>()
/** Earth with raised continents. Small ones use fewer, larger triangles. Built once, then reused. */
export function earthGeometry(detail = 3) {
  const fine = detail >= 4
  const g = made.get(fine) ?? build(fine)
  made.set(fine, g)
  return g
}
