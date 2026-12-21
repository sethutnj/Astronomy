/** Approximate visible colour for a wavelength in nm (380–750). Outside the range returns a dim grey. */
export function wavelengthToCss(nm: number, alpha = 1) {
  let r = 0
  let g = 0
  let b = 0
  if (nm >= 380 && nm < 440) [r, g, b] = [-(nm - 440) / 60, 0, 1]
  else if (nm < 490) [r, g, b] = [0, (nm - 440) / 50, 1]
  else if (nm < 510) [r, g, b] = [0, 1, -(nm - 510) / 20]
  else if (nm < 580) [r, g, b] = [(nm - 510) / 70, 1, 0]
  else if (nm < 645) [r, g, b] = [1, -(nm - 645) / 65, 0]
  else if (nm <= 750) [r, g, b] = [1, 0, 0]
  else return `rgba(90,90,110,${alpha})`
  if (nm < 380) return `rgba(90,90,110,${alpha})`
  // Fade at the edges of vision
  const f = nm < 420 ? 0.3 + (0.7 * (nm - 380)) / 40 : nm > 700 ? 0.3 + (0.7 * (750 - nm)) / 50 : 1
  const c = (v: number) => Math.round(255 * Math.pow(v * f, 0.8))
  return `rgba(${c(r)},${c(g)},${c(b)},${alpha})`
}
