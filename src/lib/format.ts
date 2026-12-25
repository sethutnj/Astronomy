import { bi } from '../lib/bi'
import type { Bi } from '../topics/tamil/lib'

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'

/** "3.2 × 10⁸" style formatting for very large or small numbers. */
export function sci(v: number, digits = 2) {
  if (v === 0) return '0'
  const e = Math.floor(Math.log10(Math.abs(v)))
  if (e >= -2 && e < 6) return v.toLocaleString(undefined, { maximumSignificantDigits: digits + 1 })
  const m = v / 10 ** e
  const sup = String(e).replace('-', '⁻').replace(/\d/g, (d) => SUP[+d])
  return `${m.toFixed(digits - 1)} × 10${sup}`
}

/** A large number the way it is said in Tamil: 1 லட்சம் = 100,000 and 1 கோடி = 10 million. */
export function taBig(v: number) {
  const three = (n: number) => Number(n.toPrecision(3)).toLocaleString('en-IN')
  if (v >= 1e12) return `${three(v / 1e12)} லட்சம் கோடி`
  if (v >= 1e7) return `${three(v / 1e7)} கோடி`
  if (v >= 1e6) return `${three(v / 1e5)} லட்சம்`
  return Math.round(v).toLocaleString('en-IN')
}

/** Human-friendly length from metres. */
export function length(m: number): Bi {
  const ly = 9.461e15
  if (m >= ly * 1e9) return bi(`${(m / ly / 1e9).toPrecision(3)} billion light-years`, `${taBig(m / ly)} ஒளியாண்டு`)
  if (m >= ly * 1e6) return bi(`${(m / ly / 1e6).toPrecision(3)} million light-years`, `${taBig(m / ly)} ஒளியாண்டு`)
  if (m >= ly * 0.1) return bi(`${(m / ly).toLocaleString(undefined, { maximumSignificantDigits: 3 })} light-years`, `${(m / ly).toLocaleString(undefined, { maximumSignificantDigits: 3 })} ஒளியாண்டு`)
  if (m >= 1e3) return bi(`${(m / 1e3).toLocaleString(undefined, { maximumSignificantDigits: 3 })} km`, `${(m / 1e3).toLocaleString(undefined, { maximumSignificantDigits: 3 })} கி.மீ`)
  if (m >= 1) return bi(`${m.toPrecision(3)} m`, `${m.toPrecision(3)} மீ`)
  if (m >= 1e-2) return bi(`${(m * 100).toPrecision(3)} cm`, `${(m * 100).toPrecision(3)} செ.மீ`)
  return bi(`${(m * 1000).toPrecision(3)} mm`, `${(m * 1000).toPrecision(3)} மி.மீ`)
}
