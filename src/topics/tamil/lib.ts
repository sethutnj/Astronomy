/** A piece of text in both languages: [English, Tamil]. Use as t(...text). */
export type Bi = readonly [en: string, ta: string]

export const RAD = Math.PI / 180

/** Sun's declination (degrees) at Indian noon on a day of the year (1 to 365, for 2026). Good to about 0.02 degrees. */
export function declination(day: number) {
  const n = 9495.8 + day // days since 1 January 2000, noon UT
  const g = (357.528 + 0.9856003 * n) * RAD
  const lon = (280.46 + 0.9856474 * n + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD
  return Math.asin(Math.sin(23.436 * RAD) * Math.sin(lon)) / RAD
}

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const MONTHS_TA = ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்']
const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

/** "14 April" for a day of the year. */
export function dayLabel(day: number, lang: 'en' | 'ta') {
  let d = Math.round(day)
  let m = 0
  while (m < 11 && d > DAYS[m]) d -= DAYS[m++]
  return lang === 'ta' ? `${MONTHS_TA[m]} ${d}` : `${d} ${MONTHS_EN[m]}`
}
