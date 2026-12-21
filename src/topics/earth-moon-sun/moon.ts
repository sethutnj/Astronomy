export const SYNODIC_MONTH = 29.53

export const PHASES = [
  { name: 'New Moon', day: 0 },
  { name: 'Waxing Crescent', day: 3.69 },
  { name: 'First Quarter', day: 7.38 },
  { name: 'Waxing Gibbous', day: 11.07 },
  { name: 'Full Moon', day: 14.77 },
  { name: 'Waning Gibbous', day: 18.46 },
  { name: 'Last Quarter', day: 22.15 },
  { name: 'Waning Crescent', day: 25.84 },
] as const

/** Name of the phase for a given age of the Moon in days. */
export function phaseName(age: number) {
  const slot = Math.round((age / SYNODIC_MONTH) * 8) % 8
  return PHASES[slot].name
}

/** Fraction of the Moon's disc that is lit (0–1) for an elongation angle in radians. */
export const litFraction = (angle: number) => (1 - Math.cos(angle)) / 2

/** Turn, in degrees, that keeps the Moon's familiar side facing Earth as it goes round. */
export const nearSide = (angle: number) => (Math.atan2(Math.cos(angle), -Math.sin(angle)) * 180) / Math.PI
