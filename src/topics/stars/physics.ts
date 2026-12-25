import { bi } from '../../lib/bi'
import { clamp } from '../../lib/svg'

export const SUN_TEMP = 5772

/** Approximate colour of a blackbody at temperature `k` kelvin (Tanner Helland's fit). */
export function kelvinToRgb(k: number): [number, number, number] {
  const t = k / 100
  let r: number
  let g: number
  let b: number
  if (t <= 66) {
    r = 255
    g = 99.4708025861 * Math.log(t) - 161.1195681661
    b = t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307
  } else {
    r = 329.698727446 * Math.pow(t - 60, -0.1332047592)
    g = 288.1221695283 * Math.pow(t - 60, -0.0755148492)
    b = 255
  }
  return [clamp(r, 0, 255), clamp(g, 0, 255), clamp(b, 0, 255)].map(Math.round) as [number, number, number]
}

export const kelvinToCss = (k: number) => `rgb(${kelvinToRgb(k).join(',')})`

/** Planck spectral radiance (arbitrary units) at wavelength `nm` for temperature `k`. */
export function planck(nm: number, k: number) {
  const lambda = nm * 1e-9
  const h = 6.626e-34
  const c = 2.998e8
  const kb = 1.381e-23
  return 1 / (Math.pow(lambda, 5) * (Math.exp((h * c) / (lambda * kb * k)) - 1))
}

/** Wien's displacement law: peak wavelength in nm. */
export const wienPeakNm = (k: number) => 2.898e6 / k

export const SPECTRAL_CLASSES = [
  { cls: 'O', min: 30_000, color: bi('Blue', 'நீல'), example: bi('Naos (ζ Puppis)', 'நாவோஸ் (ζ Puppis)') },
  { cls: 'B', min: 10_000, color: bi('Blue-white', 'நீல-வெள்ளை'), example: bi('Rigel', 'ரிகல்') },
  { cls: 'A', min: 7_500, color: bi('White', 'வெள்ளை'), example: bi('Sirius, Vega', 'சிரியஸ், வேகா') },
  { cls: 'F', min: 6_000, color: bi('Yellow-white', 'மஞ்சள்-வெள்ளை'), example: bi('Procyon', 'புரோசியான்') },
  { cls: 'G', min: 5_200, color: bi('Yellow', 'மஞ்சள்'), example: bi('the Sun', 'சூரியன்') },
  { cls: 'K', min: 3_700, color: bi('Orange', 'ஆரஞ்சு'), example: bi('Arcturus', 'சுவாதி') },
  { cls: 'M', min: 0, color: bi('Red', 'சிவப்பு'), example: bi('Betelgeuse, Proxima Centauri', 'திருவாதிரை, பிராக்சிமா') },
] as const

export const spectralClass = (k: number) => SPECTRAL_CLASSES.find((s) => k >= s.min) ?? SPECTRAL_CLASSES[6]

/** Deterministic pseudo-random numbers (so background dots don't jump between renders). */
export function seeded(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
