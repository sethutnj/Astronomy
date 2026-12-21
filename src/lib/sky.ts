/**
 * Where the Sun, Moon and naked-eye planets stand in Thanjavur's sky, worked out on this computer,
 * so it needs no internet. Planets: JPL's approximate orbits (E. M. Standish, 1800 to 2050).
 * Moon: the largest terms from J. Meeus, "Astronomical Algorithms". Checked against JPL Horizons.
 */
export const THANJAVUR = { lat: 10.787, lon: 79.138 }

const RAD = Math.PI / 180
const MIN = 60_000
const DAY = 86_400_000
const IST = 330 * MIN
const sin = (d: number) => Math.sin(d * RAD)
const cos = (d: number) => Math.cos(d * RAD)
export const wrap = (d: number) => ((d % 360) + 360) % 360

/** Days since noon on 1 January 2000. */
const days = (ms: number) => ms / DAY - 10957.5
/** Terrestrial time runs about 70 s ahead of clock time in these years. */
const century = (ms: number) => (days(ms) + 70 / 86400) / 36525

export type PlanetName = 'mercury' | 'venus' | 'mars' | 'jupiter' | 'saturn'
export type SkyBody = 'sun' | 'moon' | PlanetName
export const NAKED_EYE: PlanetName[] = ['mercury', 'venus', 'mars', 'jupiter', 'saturn']

/** a, e, I, L, long. of perihelion, long. of node; then the change of each per century. */
const ORBITS: Record<PlanetName | 'earth', readonly number[]> = {
  mercury: [0.38709927, 0.20563593, 7.00497902, 252.2503235, 77.45779628, 48.33076593, 0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081],
  venus: [0.72333566, 0.00677672, 3.39467605, 181.9790995, 131.60246718, 76.67984255, 0.0000039, -0.00004107, -0.0007889, 58517.81538729, 0.00268329, -0.27769418],
  earth: [1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0, 0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0],
  mars: [1.52371034, 0.0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891, 0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343],
  jupiter: [5.202887, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909, -0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106],
  saturn: [9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448, -0.0012506, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794],
}

/** Position round the Sun in astronomical units, on the plane of Earth's orbit in 2000. */
function helio(name: PlanetName | 'earth', T: number): [number, number, number] {
  const [a, e, inc, L, peri, node] = ORBITS[name].slice(0, 6).map((v, i) => v + ORBITS[name][i + 6] * T)
  const M = wrap(L - peri)
  let E = M + (e / RAD) * sin(M)
  for (let i = 0; i < 6; i++) E -= (E - (e / RAD) * sin(E) - M) / (1 - e * cos(E))
  const x = a * (cos(E) - e)
  const y = a * Math.sqrt(1 - e * e) * sin(E)
  const w = peri - node
  const [u, v] = [x * cos(w) - y * sin(w), x * sin(w) + y * cos(w)]
  return [u * cos(node) - v * sin(node) * cos(inc), u * sin(node) + v * cos(node) * cos(inc), v * sin(inc)]
}

/** D, M, M', F multiples, then the size in degrees. */
const MOON_LON = [
  [0, 0, 1, 0, 6.288774], [2, 0, -1, 0, 1.274027], [2, 0, 0, 0, 0.658314], [0, 0, 2, 0, 0.213618], [0, 1, 0, 0, -0.185116],
  [0, 0, 0, 2, -0.114332], [2, 0, -2, 0, 0.058793], [2, -1, -1, 0, 0.057066], [2, 0, 1, 0, 0.053322], [2, -1, 0, 0, 0.045758],
  [0, 1, -1, 0, -0.040923], [1, 0, 0, 0, -0.03472], [0, 1, 1, 0, -0.030383], [2, 0, 0, -2, 0.015327], [0, 0, 1, 2, -0.012528], [0, 0, 1, -2, 0.01098],
]
const MOON_LAT = [
  [0, 0, 0, 1, 5.128122], [0, 0, 1, 1, 0.280602], [0, 0, 1, -1, 0.277693], [2, 0, 0, -1, 0.173237], [2, 0, -1, 1, 0.055413],
  [2, 0, -1, -1, 0.046271], [2, 0, 0, 1, 0.032573], [0, 0, 2, 1, 0.017198], [2, 0, 1, -1, 0.009266],
]

type Ecliptic = { lon: number; lat: number }
const obliquity = (T: number) => 23.43929 - 0.013004 * T

function sunLongitude(T: number) {
  const M = 357.52911 + 35999.05029 * T
  const C = (1.914602 - 0.004817 * T) * sin(M) + 0.019993 * sin(2 * M) + 0.000289 * sin(3 * M)
  return wrap(280.46646 + 36000.76983 * T + C - 0.0057)
}

function moonEcliptic(T: number): Ecliptic {
  const [D, M, Mp, F] = [297.85019 + 445267.114034 * T, 357.52911 + 35999.05029 * T, 134.96337 + 477198.867505 * T, 93.27209 + 483202.017523 * T]
  const sum = (rows: number[][]) => rows.reduce((s, [d, m, p, f, size]) => s + size * sin(d * D + m * M + p * Mp + f * F), 0)
  return { lon: wrap(218.316448 + 481267.881234 * T + sum(MOON_LON)), lat: sum(MOON_LAT) }
}

function ecliptic(body: SkyBody, T: number): Ecliptic {
  if (body === 'sun') return { lon: sunLongitude(T), lat: 0 }
  if (body === 'moon') return moonEcliptic(T)
  const [p, e] = [helio(body, T), helio('earth', T)]
  const [x, y, z] = p.map((v, i) => v - e[i])
  // 1.397 degrees a century: the slow turn of Earth's axis since 2000
  return { lon: wrap(Math.atan2(y, x) / RAD + 1.397 * T), lat: Math.atan2(z, Math.hypot(x, y)) / RAD }
}

const turn = (ms: number) => 280.46062 + 360.98564737 * days(ms) + THANJAVUR.lon

export type Spot = { alt: number; az: number }

/** Height above the horizon and compass direction (0 north, 90 east) of a place among the stars, in degrees. */
function spotOf(ra: number, dec: number, ms: number): Spot {
  const H = turn(ms) - ra
  const { lat } = THANJAVUR
  const alt = Math.asin(sin(lat) * sin(dec) + cos(lat) * cos(dec) * cos(H)) / RAD
  const az = wrap(Math.atan2(-cos(dec) * sin(H), sin(dec) * cos(lat) - cos(dec) * cos(H) * sin(lat)) / RAD)
  return { alt, az }
}

/** A star's place from its position in the year 2000 (degrees). */
export function starSpot(ra: number, dec: number, ms: number): Spot {
  const T = century(ms)
  return spotOf(ra + (1.2812 + 0.5567 * sin(ra) * Math.tan(dec * RAD)) * T, dec + 0.5567 * cos(ra) * T, ms)
}

/** Without air bending the light. The Moon is near enough that standing on Earth's surface lowers it by up to a degree. */
export function bodySpot(body: SkyBody, ms: number): Spot {
  const T = century(ms)
  const { lon, lat } = ecliptic(body, T)
  const ob = obliquity(T)
  const ra = Math.atan2(sin(lon) * cos(ob) - Math.tan(lat * RAD) * sin(ob), cos(lon)) / RAD
  const dec = Math.asin(sin(lat) * cos(ob) + cos(lat) * sin(ob) * sin(lon)) / RAD
  const spot = spotOf(ra, dec, ms)
  if (body === 'moon') spot.alt -= (0.9508 + 0.0518 * cos(134.96 + 477198.868 * T)) * cos(spot.alt)
  return spot
}

/** How far the Moon has gone from new Moon, in degrees: 90 first quarter, 180 full, 270 last quarter. */
export function moonAngle(ms: number) {
  const T = century(ms)
  return wrap(moonEcliptic(T).lon - sunLongitude(T))
}

/** Share of the Moon's face that is lit, 0 to 1. */
export function moonLit(ms: number) {
  const T = century(ms)
  const m = moonEcliptic(T)
  return (1 - cos(m.lat) * cos(m.lon - sunLongitude(T))) / 2
}

/** First moment after `from` when the body crosses `height`, going up or down. */
function crossing(body: SkyBody, from: number, to: number, height: number, up: boolean): number | null {
  const step = 5 * MIN
  const over = (ms: number) => bodySpot(body, ms).alt - height
  let a = over(from)
  for (let t = from; t < to; t += step) {
    const b = over(t + step)
    if (up ? a < 0 && b >= 0 : a >= 0 && b < 0) return t + (step * a) / (a - b)
    a = b
  }
  return null
}

const EDGE = { sun: -0.833, moon: -0.833, planet: -0.567 }
const edge = (b: SkyBody) => (b === 'sun' || b === 'moon' ? EDGE[b] : EDGE.planet)
export const rises = (b: SkyBody, from: number, to: number) => crossing(b, from, to, edge(b), true)
export const sets = (b: SkyBody, from: number, to: number) => crossing(b, from, to, edge(b), false)

/** The planet is worth looking for from `from` to `until`; `dusk` and `dawn` say the darkness, not the planet, set the limit. */
export type Showing = { planet: PlanetName; from: number; until: number; dusk: boolean; dawn: boolean }
export type Night = { sunset: number; sunrise: number; dark: number; light: number; moonrise: number | null; moonset: number | null; planets: Showing[]; hidden: PlanetName[] }

/** High enough to clear trees and haze. */
const CLEAR = 8
/** How far below the horizon the Sun must be: bright planets show in twilight, fainter ones need more dark. */
const NEEDS: Record<PlanetName, number> = { venus: -4, jupiter: -6, mercury: -7, mars: -9, saturn: -9 }

/** The night now under way, or the coming one if the Sun is up. All times are the same moments everywhere; show them with `clock`. */
export function tonight(now: number): Night {
  const midnight = Math.floor((now + IST) / DAY) * DAY - IST
  const dawnToday = rises('sun', midnight + 4 * 60 * MIN, midnight + 9 * 60 * MIN)!
  const evening = (now < dawnToday ? midnight - DAY : midnight) + 15 * 60 * MIN
  const sunset = sets('sun', evening, evening + DAY / 2)!
  const sunrise = rises('sun', sunset, sunset + DAY)!
  const planets: Showing[] = []
  const hidden: PlanetName[] = []
  for (const planet of NAKED_EYE) {
    const dusk = crossing('sun', sunset - 5 * MIN, sunrise, NEEDS[planet], false)!
    const dawn = crossing('sun', dusk, sunrise + 60 * MIN, NEEDS[planet], true)!
    const upAtDusk = bodySpot(planet, dusk).alt >= CLEAR
    const from = upAtDusk ? dusk : crossing(planet, dusk, dawn, CLEAR, true)
    const down = from === null ? null : crossing(planet, from, dawn, CLEAR, false)
    const until = down ?? dawn
    // Less than a quarter of an hour is too short to find it
    if (from === null || until - from < 15 * MIN) hidden.push(planet)
    else planets.push({ planet, from, until, dusk: upAtDusk, dawn: down === null })
  }
  planets.sort((a, b) => a.from - b.from || b.until - a.until)
  return {
    sunset,
    sunrise,
    dark: crossing('sun', sunset - 5 * MIN, sunrise, -18, false)!,
    light: crossing('sun', sunset, sunrise, -18, true)!,
    moonrise: rises('moon', sunset, sunrise),
    moonset: sets('moon', sunset, sunrise),
    planets,
    hidden,
  }
}

/** "6:04 pm" in Indian time, whatever the laptop is set to. */
export function clock(ms: number, lang: 'en' | 'ta') {
  const m = Math.floor((ms + IST + 30_000) / MIN) % 1440
  const h = Math.floor(m / 60)
  const text = `${h % 12 || 12}:${String(m % 60).padStart(2, '0')}`
  if (lang === 'en') return `${text} ${h < 12 ? 'am' : 'pm'}`
  const part = h < 4 ? 'இரவு' : h < 12 ? 'காலை' : h < 16 ? 'பகல்' : h < 19 ? 'மாலை' : 'இரவு'
  return `${part} ${text}`
}

/** "21 December" in Indian time. */
export const nightDate = (ms: number, lang: 'en' | 'ta') =>
  new Date(ms).toLocaleDateString(lang === 'ta' ? 'ta-IN' : 'en-GB', { day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' })

const WAYS = [['north', 'வடக்கு'], ['north-east', 'வடகிழக்கு'], ['east', 'கிழக்கு'], ['south-east', 'தென்கிழக்கு'], ['south', 'தெற்கு'], ['south-west', 'தென்மேற்கு'], ['west', 'மேற்கு'], ['north-west', 'வடமேற்கு']] as const
type Bi = readonly [en: string, ta: string]
export const compass = (az: number): Bi => WAYS[Math.round(wrap(az) / 45) % 8]

const PHASE_NAMES = [
  ['New Moon', 'அமாவாசை'], ['Waxing crescent', 'வளர்பிறை'], ['First quarter', 'வளர்பிறை அரைநிலா'], ['Waxing gibbous', 'வளர்பிறை'],
  ['Full Moon', 'பௌர்ணமி'], ['Waning gibbous', 'தேய்பிறை'], ['Last quarter', 'தேய்பிறை அரைநிலா'], ['Waning crescent', 'தேய்பிறை'],
] as const
/** The Moon moves up to 15 degrees between one evening and the next, so 7.6 either side gives every month its full Moon night. */
export function phaseOf(angle: number): Bi {
  const main = Math.round(angle / 90)
  if (Math.abs(angle - main * 90) < 7.6) return PHASE_NAMES[(main % 4) * 2]
  return PHASE_NAMES[Math.floor(angle / 90) * 2 + 1]
}

/** Unit vector to a place in the sky: right, up and forward for someone facing the direction `facing`. */
function toward({ alt, az }: Spot, facing: number): [number, number, number] {
  return [cos(alt) * sin(az - facing), sin(alt), cos(alt) * cos(az - facing)]
}
/** Flattens the sky: the horizon is a straight line at 0, and 2 is a quarter-turn up or to the side. Null behind the viewer. */
export function onPicture(spot: Spot, facing: number): [number, number] | null {
  const [x, y, z] = toward(spot, facing)
  return z < -0.45 ? null : [(2 * x) / (1 + z), (2 * y) / (1 + z)]
}

/** How the Moon looks at a moment: which way its lit side points and how far it leans, as seen from Thanjavur. */
export function moonLook(ms: number, facing?: number) {
  const moon = bodySpot('moon', ms)
  const front = facing ?? moon.az
  const from = toward(moon, front)
  /** Angle on the picture, anticlockwise from the right, of the way from the Moon to another place. */
  const way = (to: Spot) => {
    const v = toward(to, front)
    const near = from.map((m, i) => m + 0.01 * v[i])
    const size = Math.hypot(...near)
    const flat = ([x, y, z]: number[]) => [x / (1 + z), y / (1 + z)]
    const [a, b] = [flat(from), flat(near.map((n) => n / size))]
    return Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD
  }
  const age = moonAngle(ms)
  const toSun = way(bodySpot('sun', ms))
  return { sun: [sin(age <= 180 ? age : 360 - age) * cos(toSun), sin(age <= 180 ? age : 360 - age) * sin(toSun), -cos(age)] as const, tilt: way({ alt: THANJAVUR.lat, az: 0 }) - 90 }
}
