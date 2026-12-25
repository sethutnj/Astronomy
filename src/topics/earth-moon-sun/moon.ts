import { bi } from '../../lib/bi'

export const SYNODIC_MONTH = 29.53

export const PHASES = [
  { name: bi('New Moon', 'அமாவாசை'), day: 0 },
  { name: bi('Waxing Crescent', 'வளர்பிறை'), day: 3.69 },
  { name: bi('First Quarter', 'முதல் அரைநிலா'), day: 7.38 },
  { name: bi('Waxing Gibbous', 'வளரும் குமிழ் நிலா'), day: 11.07 },
  { name: bi('Full Moon', 'பௌர்ணமி'), day: 14.77 },
  { name: bi('Waning Gibbous', 'தேயும் குமிழ் நிலா'), day: 18.46 },
  { name: bi('Last Quarter', 'கடைசி அரைநிலா'), day: 22.15 },
  { name: bi('Waning Crescent', 'தேய்பிறை'), day: 25.84 },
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
