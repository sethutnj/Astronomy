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

/** Human-friendly length from metres. */
export function length(m: number) {
  const ly = 9.461e15
  if (m >= ly * 1e9) return `${(m / ly / 1e9).toPrecision(3)} billion light-years`
  if (m >= ly * 1e6) return `${(m / ly / 1e6).toPrecision(3)} million light-years`
  if (m >= ly * 0.1) return `${(m / ly).toLocaleString(undefined, { maximumSignificantDigits: 3 })} light-years`
  if (m >= 1e3) return `${(m / 1e3).toLocaleString(undefined, { maximumSignificantDigits: 3 })} km`
  if (m >= 1) return `${m.toPrecision(3)} m`
  if (m >= 1e-2) return `${(m * 100).toPrecision(3)} cm`
  return `${(m * 1000).toPrecision(3)} mm`
}
