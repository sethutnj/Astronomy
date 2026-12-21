import { Vector3 } from 'three'
import { rand } from './geometry'

export const RAD = Math.PI / 180

/** A place on the unit ball. Longitude 0 faces the viewer (+z); east is to the right. */
export const at = (lon: number, lat: number) => new Vector3(Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD))

/** Two directions along the ground at `c`. */
export function frame(c: Vector3) {
  const u = new Vector3(0, 1, 0).cross(c).normalize()
  return [u, c.clone().cross(u)] as const
}

/** The point `deg` degrees away from `c` in direction `a`. */
export function around(c: Vector3, deg: number, a: number) {
  const [u, w] = frame(c)
  return c.clone().multiplyScalar(Math.cos(deg * RAD)).addScaledVector(u, Math.sin(deg * RAD) * Math.cos(a)).addScaledVector(w, Math.sin(deg * RAD) * Math.sin(a))
}

/** Corners of a crater: a raised rim around a sunken floor. Large ones get a central peak. */
export function craterPoints(c: Vector3, r: number, base: number, put: (v: Vector3, height: number) => void) {
  const n = 9 // fewer, and the triangles cut across the rim
  const rise = Math.min(r, 5) * 0.0052
  const ring = (scale: number, h: number, wobble: number, shift: number) => {
    for (let i = 0; i < n; i++)
      put(around(c, r * scale * (1 + (rand(i + r * 40 + scale * 9) - 0.5) * wobble), ((i + shift) / n) * Math.PI * 2), base + h * (1 + (rand(i + r * 70) - 0.5) * 0.5))
  }
  ring(1.38, 0, 0.12, 0.5)
  ring(1, rise, 0.12, 0)
  ring(0.62, -rise * 0.9, 0.1, 0.5)
  put(c, base - rise * (r > 4 ? 0.2 : 0.9))
}

/** Bubbling cells: gives 1 in the middle of a cell, falling to 0 at the lanes between them. */
export const bubbles = (cells: readonly Vector3[], edge: number) => (v: Vector3) => {
  let [near, next] = [9, 9]
  for (const c of cells) {
    const d = c.distanceTo(v)
    if (d < near) [near, next] = [d, near]
    else if (d < next) next = d
  }
  return Math.min(1, (next - near) / edge)
}
