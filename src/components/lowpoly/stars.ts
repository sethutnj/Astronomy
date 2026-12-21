import { Color, type BufferGeometry, type Vector3 } from 'three'
import { scatter, triangles } from './earth'
import { fromFaces, rand } from './geometry'
import { at, bubbles, RAD } from './sphere'

/**
 * `sunlike`: small bubbling cells and tiny spots. `dwarf`: a cool red dwarf, with larger dim patches.
 * `giant`: a red giant, uneven in outline, with only a few enormous cells. `hot`: a blue-white star,
 * too hot to bubble at the surface, so smooth. `compact`: a white dwarf or neutron star, almost perfectly round.
 */
export type StarType = 'sunlike' | 'dwarf' | 'giant' | 'hot' | 'compact'

type Look = {
  /** Number of corners: large and small version. */
  corners: readonly [number, number]
  /** Number of bubbling cells and how soft their edges are; none on a smooth star. */
  cells?: readonly [count: number, edge: number]
  /** How strongly the cells and the single faces differ in brightness. */
  contrast: number
  speckle: number
  /** How far cells rise and sink, in star radii. */
  relief: number
  /** Dim patches: longitude, latitude, radius in degrees. */
  spots?: readonly (readonly [number, number, number])[]
  /** Height divided by width: hot stars spin fast and are a little flattened. */
  squash?: number
  /** How the star turns, and how much its edge darkens. */
  speed: number
  edge: readonly [number, number, number]
}

export const STAR_LOOKS: Record<StarType, Look> = {
  sunlike: { corners: [1150, 230], cells: [130, 0.2], contrast: 0.62, speckle: 0.34, relief: 0.018, speed: 0.12, edge: [0.86, 0.6, 0.42],
    spots: [[24, 15, 2], [19, 17, 1.4], [-30, -18, 1.7], [128, 20, 2], [-160, -13, 2], [-98, 14, 1.6]] },
  dwarf: { corners: [1000, 220], cells: [190, 0.16], contrast: 0.42, speckle: 0.4, relief: 0.012, speed: 0.2, edge: [0.74, 0.42, 0.34],
    spots: [[22, 34, 9], [34, 27, 5], [-46, -28, 8], [-20, 62, 7], [110, 12, 9], [98, 20, 5], [178, -36, 9], [-110, 24, 8]] },
  giant: { corners: [950, 260], cells: [22, 0.5], contrast: 0.95, speckle: 0.24, relief: 0.075, speed: 0.03, edge: [0.62, 0.3, 0.24] },
  hot: { corners: [520, 170], contrast: 0, speckle: 0.42, relief: 0, squash: 0.95, speed: 0.4, edge: [0.55, 0.68, 0.98] },
  compact: { corners: [320, 150], contrast: 0, speckle: 0.26, relief: 0, speed: 0.5, edge: [0.66, 0.78, 1] },
}

/** Each face stores its brightness (0 to 1) in red and how much a dim patch covers it in green; StarMaterial adds the star's own colour. */
function build(type: StarType, fine: boolean) {
  const { corners, cells, contrast, speckle, relief, spots = [], squash = 1 } = STAR_LOOKS[type]
  const count = cells && (fine ? cells[0] : Math.max(12, cells[0] / 4))
  const rising = cells ? bubbles(scatter(count!, 0.9), cells[1] * (fine ? 1 : 1.8)) : () => 0.5
  const patches = spots.map(([lon, lat, r]) => ({ c: at(lon, lat), r }))
  const place: number[] = []
  const colours: number[] = []
  // Each huge cell of a giant also has its own height, so the outline is lumpy
  const height = (v: Vector3) => 1 + (rising(v) - 0.6) * relief + (type === 'giant' ? Math.sin(v.x * 3.1 + 1) * Math.sin(v.y * 2.7) * 0.03 : 0)

  triangles(scatter(corners[fine ? 0 : 1], 0.8)).forEach((t, i) => {
    const m = t[0].clone().add(t[1]).add(t[2]).normalize()
    const tone = 0.5 + (rising(m) - 0.5) * contrast + (rand(i + 11) - 0.5) * speckle
    const dim = Math.max(0, ...patches.map(({ c, r }) => { const d = c.angleTo(m) / RAD / r; return d < 0.6 ? 1 : d < 1.1 ? 0.5 : 0 }))
    const c = new Color(Math.min(1, Math.max(0, tone)), dim, 0)
    for (const v of t) {
      const h = height(v)
      place.push(v.x * h, v.y * h * squash, v.z * h)
      colours.push(c.r, c.g, c.b)
    }
  })
  return fromFaces(place, colours)
}

const made = new Map<string, BufferGeometry>()
/** The surface of a star of the given type. Built once, then reused. */
export function starSurface(type: StarType, detail = 1) {
  const fine = detail >= 2
  const key = `${type} ${fine}`
  const g = made.get(key) ?? build(type, fine)
  made.set(key, g)
  return g
}
