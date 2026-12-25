/**
 * The Moon crossing the Sun on 7 June 894 (Julian calendar) as seen from Takkolam, 13.02° N 79.73° E, every
 * five minutes from 5:20 PM local mean time: Moon's centre right of and above the Sun's centre, in Sun radii.
 * Our own calculation, with the Earth's slowing (delta T) taken as 2050 s; its uncertainty shifts the times by a few minutes.
 */
const START = 1040
const TRACK = [
  [2.065, -0.682], [2.006, -0.496], [1.944, -0.309], [1.878, -0.122], [1.809, 0.066], [1.737, 0.254], [1.661, 0.443],
  [1.582, 0.633], [1.5, 0.823], [1.414, 1.013], [1.324, 1.204], [1.231, 1.395], [1.134, 1.586],
] as const
const MOON = 1.062

export const FIRST = START
/** Sunset, by the same clock. */
export const LAST = START + (TRACK.length - 1) * 5
export const GREATEST = 1075

/** Minutes after midnight in, the Moon's place and the share of the Sun's width it covers out. */
export function moonAt(minute: number) {
  const f = Math.min(Math.max((minute - START) / 5, 0), TRACK.length - 1.0001)
  const i = Math.floor(f)
  const [a, b] = [TRACK[i], TRACK[i + 1]]
  const x = a[0] + (b[0] - a[0]) * (f - i)
  const y = a[1] + (b[1] - a[1]) * (f - i)
  return { moon: { x, y, k: MOON }, covered: Math.max(0, (1 + MOON - Math.hypot(x, y)) / 2) }
}

/** The other possible eclipse, 28 May 895, at its greatest (39%, about 6:05 AM), worked out the same way. */
export const OTHER = { x: 1.136, y: -0.497, k: 1.023 }
