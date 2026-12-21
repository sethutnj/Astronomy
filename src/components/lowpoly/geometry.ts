import { BufferAttribute, BufferGeometry, Color, ExtrudeGeometry, IcosahedronGeometry, PlaneGeometry, Shape } from 'three'
import type { Pt } from './items'

/** A repeatable random number, so shapes look the same on every visit. */
export const rand = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return s - Math.floor(s)
}

/** Gives every triangle one flat colour. */
export function paint(source: BufferGeometry, colorOf: (x: number, y: number, z: number, face: number) => Color) {
  const g = source.index ? source.toNonIndexed() : source
  const p = g.getAttribute('position')
  const colors = new Float32Array(p.count * 3)
  for (let i = 0; i < p.count; i += 3) {
    const c = colorOf((p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3, i / 3)
    for (let k = 0; k < 3; k++) c.toArray(colors, (i + k) * 3)
  }
  g.setAttribute('color', new BufferAttribute(colors, 3))
  g.computeVertexNormals()
  return g
}

/** A shape from a plain list of triangle corners and their colours. */
export function fromFaces(place: number[], colours: number[]) {
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(place), 3))
  g.setAttribute('color', new BufferAttribute(new Float32Array(colours), 3))
  g.computeVertexNormals()
  return g
}

export const mix = (a: string, b: string, t: number) => new Color(a).lerp(new Color(b), t)

/** A glowing lump, for a burning meteor. */
export const emberGeometry = (detail = 1) => paint(new IcosahedronGeometry(1, detail), (_x, y, _z, f) => mix('#ffe08a', '#ff8a2a', Math.min(1, rand(f) * 0.75 + (1 - y) * 0.13)))

/** Pale faces, to be multiplied by a star's colour. */
export const starGeometry = (detail = 1) => paint(new IcosahedronGeometry(1, detail), (_x, y, _z, f) => mix('#ffffff', '#cfcfcf', Math.min(1, rand(f) * 0.7 + (1 - y) * 0.15)))

export const ballGeometry = (color: string, detail = 1) => paint(new IcosahedronGeometry(1, detail), (_x, _y, _z, f) => mix(color, '#1a1030', rand(f + 3) * 0.28))

/** A standing stone: a tapered six-sided block with a slanted, uneven top. Base at 0, height 1. */
export function stoneGeometry(seed: number) {
  const ring = (y: number, r: number, tilt: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2
      const rr = r * (0.85 + rand(seed + i + y * 10) * 0.3)
      return [Math.cos(a) * rr, y + Math.cos(a) * tilt, Math.sin(a) * rr * 0.8]
    })
  const rings = [ring(-0.03, 0.2, 0), ring(0.5, 0.175, 0.02), ring(0.93, 0.13, 0.06)]
  const v: number[] = []
  for (let k = 0; k < 2; k++)
    for (let i = 0; i < 6; i++) {
      const [a, b, c, d] = [rings[k][i], rings[k][(i + 1) % 6], rings[k + 1][(i + 1) % 6], rings[k + 1][i]]
      v.push(...a, ...c, ...b, ...a, ...d, ...c)
    }
  for (let i = 0; i < 6; i++) v.push(...rings[2][i], 0.01, 1.02, 0, ...rings[2][(i + 1) % 6])
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(v), 3))
  return paint(g, (_x, _y, _z, f) => mix('#8b90b0', '#565c80', rand(seed * 5 + f)))
}

/** Gently uneven ground, flat where objects stand (z near 0). */
export function groundGeometry(width: number, zFar: number, zNear: number, colors: readonly [string, string]) {
  const depth = zNear - zFar
  const g = new PlaneGeometry(width, depth, 26, 7)
  g.rotateX(-Math.PI / 2)
  g.translate(0, 0, (zNear + zFar) / 2)
  const p = g.getAttribute('position')
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i)
    const edge = z <= zFar + 1
    p.setX(i, p.getX(i) + (rand(i) - 0.5) * 16)
    p.setY(i, edge ? rand(i + 5) * 7 : Math.abs(z) < 26 ? 0 : (rand(i + 9) - 0.6) * 5)
  }
  return paint(g, (_x, _y, _z, f) => mix(colors[0], colors[1], rand(f)))
}

const extrude = (shape: Shape, depth: number, bevel: number) => {
  const g = new ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 1, curveSegments: 1 })
  g.translate(0, 0, -depth - bevel) // front face at z = 0
  return g
}

export function wedgeGeometry(r0: number, r1: number, a0: number, a1: number) {
  const steps = Math.max(2, Math.round((a1 - a0) / 10))
  const at = (r: number, deg: number): [number, number] => [Math.sin((deg * Math.PI) / 180) * r, Math.cos((deg * Math.PI) / 180) * r]
  const shape = new Shape()
  for (let i = 0; i <= steps; i++) {
    const p = at(r1, a0 + ((a1 - a0) * i) / steps)
    if (i) shape.lineTo(...p)
    else shape.moveTo(...p)
  }
  for (let i = steps; i >= 0; i--) shape.lineTo(...at(r0, a0 + ((a1 - a0) * i) / steps))
  shape.closePath()
  return extrude(shape, 34, 2)
}

export function discGeometry(r: number) {
  const shape = new Shape()
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2
    if (i) shape.lineTo(Math.cos(a) * r, Math.sin(a) * r)
    else shape.moveTo(Math.cos(a) * r, Math.sin(a) * r)
  }
  shape.closePath()
  return extrude(shape, 14, 2)
}

export function slabGeometry(outline: readonly Pt[]) {
  const shape = new Shape()
  outline.forEach(([x, y], i) => (i ? shape.lineTo(x, -y) : shape.moveTo(x, -y)))
  shape.closePath()
  return extrude(shape, 34, 0)
}

export function inside([x, y]: Pt, poly: readonly Pt[]) {
  let hit = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit
  }
  return hit
}

/** Folded, hilly triangles laid over the map, rising around each hill. */
export function reliefGeometry(outline: readonly Pt[], hills: readonly Pt[]) {
  const step = 21
  const xs = outline.map((p) => p[0])
  const ys = outline.map((p) => p[1])
  const [x0, y0] = [Math.min(...xs), Math.min(...ys)]
  const cols = Math.ceil((Math.max(...xs) - x0) / step) + 1
  const rows = Math.ceil((Math.max(...ys) - y0) / step) + 1
  const corner = (c: number, r: number) => {
    const n = c * 71 + r * 13
    const x = x0 + (c + (r % 2) / 2) * step + (rand(n) - 0.5) * 9
    const y = y0 + r * step + (rand(n + 1) - 0.5) * 9
    const lift = hills.reduce((m, [hx, hy]) => Math.max(m, 30 * Math.exp(-((x - hx) ** 2 + (y - hy) ** 2) / 900)), 0)
    return [x, y, 1 + rand(n + 2) * 5 + lift]
  }
  const v: number[] = []
  const tri = (...t: number[][]) => {
    if (t.every(([x, y]) => inside([x, y], outline))) for (const [x, y, z] of t) v.push(x, -y, z)
  }
  for (let r = 0; r < rows; r++)
    for (let c = -1; c < cols; c++) {
      const [a, b, d, e] = [corner(c, r), corner(c + 1, r), corner(c, r + 1), corner(c + 1, r + 1)]
      if (r % 2) {
        tri(a, d, e)
        tri(a, e, b)
      } else {
        tri(a, d, b)
        tri(b, d, e)
      }
    }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(v), 3))
  return paint(g, (_x, _y, z, f) => mix(mix('#1f5a4c', '#2b6d58', rand(f)).getStyle(), '#8a7350', Math.min(1, Math.max(0, (z - 7) / 20))))
}
