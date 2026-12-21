export const deg = (d: number) => (d * Math.PI) / 180
export const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi)
export const mod = (a: number, n: number) => ((a % n) + n) % n

/**
 * SVG path for the lit part of a Moon (or planet) seen from Earth.
 * `phase` is the Sun–Earth–Moon elongation in radians: 0 = new, π = full.
 * Northern-hemisphere view: waxing phases are lit on the right.
 */
export function moonLitPath(phase: number, r: number) {
  const p = mod(phase, Math.PI * 2)
  const rx = Math.abs(Math.cos(p)) * r
  if (p <= Math.PI) {
    const sweep = p > Math.PI / 2 ? 1 : 0
    return `M 0 ${-r} A ${r} ${r} 0 0 1 0 ${r} A ${rx} ${r} 0 0 ${sweep} 0 ${-r} Z`
  }
  const sweep = p < (3 * Math.PI) / 2 ? 0 : 1
  return `M 0 ${-r} A ${r} ${r} 0 0 0 0 ${r} A ${rx} ${r} 0 0 ${sweep} 0 ${-r} Z`
}
