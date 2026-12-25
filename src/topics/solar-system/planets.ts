import { bi } from '../../lib/bi'
import type { Bi } from '../tamil/lib'
import type { PlanetId } from '../../components/lowpoly/planets'

/** Approximate planetary data (NASA fact sheets). Moon counts change as new ones are found. */
export type Planet = {
  id: PlanetId
  name: Bi
  color: string
  /** Semi-major axis in AU */
  au: number
  /** Orbital period in Earth days */
  periodDays: number
  /** Mean radius in km */
  radiusKm: number
  /** Length of a full spin (sidereal rotation) as readable text */
  spin: Bi
  moons: string
  /** Surface gravity (m/s²); cloud-top gravity for the giants */
  gravity: number
  /** Mean temperature °C */
  tempC: number
  kind: Bi
  fact: Bi
  rings?: boolean
}

export const SUN_RADIUS_KM = 695_700

const ROCKY = bi('Rocky planet', 'பாறைக் கோள்')
const GAS = bi('Gas giant planet', 'வாயு அரக்கக் கோள்')
const ICE = bi('Ice giant planet', 'பனி அரக்கக் கோள்')

export const PLANETS: Planet[] = [
  {
    id: 'mercury', name: bi('Mercury', 'புதன்'), color: '#b5b0a8', au: 0.387, periodDays: 88, radiusKm: 2440, spin: bi('58.6 days', '58.6 நாட்கள்'),
    moons: '0', gravity: 3.7, tempC: 167, kind: ROCKY,
    fact: bi('Smallest planet. No air to hold heat, so it swings from 430 °C by day to −180 °C at night.', 'மிகச் சிறிய கோள். வெப்பத்தைப் பிடித்துவைக்கக் காற்று இல்லை; பகலில் 430 °C, இரவில் −180 °C.'),
  },
  {
    id: 'venus', name: bi('Venus', 'வெள்ளி'), color: '#e8c27a', au: 0.723, periodDays: 224.7, radiusKm: 6052, spin: bi('243 days (backwards)', '243 நாட்கள் (எதிர்த்திசை)'),
    moons: '0', gravity: 8.87, tempC: 464, kind: ROCKY,
    fact: bi('Hottest planet: its thick CO₂ atmosphere traps heat. A day on Venus is longer than its year.', 'மிக வெப்பமான கோள்: அடர்ந்த CO₂ காற்று வெப்பத்தைப் பிடித்துவைக்கிறது. அதன் ஒரு சுழற்சி அதன் ஆண்டை விட நீளம்.'),
  },
  {
    id: 'earth', name: bi('Earth', 'பூமி'), color: '#4f93d8', au: 1, periodDays: 365.25, radiusKm: 6371, spin: bi('23 h 56 min', '23 மணி 56 நிமி'),
    moons: '1', gravity: 9.81, tempC: 15, kind: ROCKY,
    fact: bi('The only place we know of with life, and with liquid water on its surface.', 'உயிர்களும், மேற்பரப்பில் திரவ நீரும் இருப்பதாக நாம் அறிந்த ஒரே இடம்.'),
  },
  {
    id: 'mars', name: bi('Mars', 'செவ்வாய்'), color: '#d0603b', au: 1.524, periodDays: 687, radiusKm: 3390, spin: bi('24 h 37 min', '24 மணி 37 நிமி'),
    moons: '2', gravity: 3.71, tempC: -65, kind: ROCKY,
    fact: bi('Home to Olympus Mons, the largest volcano in the Solar System, about 2.5× the height of Everest.', 'சூரியக் குடும்பத்தின் மிகப்பெரிய எரிமலையான ஒலிம்பஸ் மோன்ஸ் இங்கே உள்ளது; உயரம் எவரெஸ்ட்டைப் போல் சுமார் 2.5 மடங்கு.'),
  },
  {
    id: 'jupiter', name: bi('Jupiter', 'வியாழன்'), color: '#d9b38c', au: 5.203, periodDays: 4333, radiusKm: 69_911, spin: bi('9 h 56 min', '9 மணி 56 நிமி'),
    moons: '95+', gravity: 24.79, tempC: -110, kind: GAS,
    fact: bi('More than twice the mass of all other planets combined. Its Great Red Spot is a storm wider than Earth.', 'மற்ற எல்லாக் கோள்களின் மொத்த நிறையைப் போல் இரு மடங்குக்கும் மேல். அதன் பெரும் சிவப்புப் புள்ளி, பூமியை விட அகலமான புயல்.'),
  },
  {
    id: 'saturn', name: bi('Saturn', 'சனி'), color: '#e3d19a', au: 9.537, periodDays: 10_759, radiusKm: 58_232, spin: bi('10 h 34 min', '10 மணி 34 நிமி'),
    moons: '270+', gravity: 10.44, tempC: -140, kind: GAS, rings: true,
    fact: bi('Its rings are mostly ice, hundreds of thousands of km wide but often only about 10 m thick.', 'அதன் வளையங்கள் பெரும்பாலும் பனி; அகலம் லட்சக்கணக்கான கி.மீ, தடிமன் பல இடங்களில் சுமார் 10 மீ மட்டுமே.'),
  },
  {
    id: 'uranus', name: bi('Uranus', 'யுரேனஸ்'), color: '#8fd8e0', au: 19.19, periodDays: 30_687, radiusKm: 25_362, spin: bi('17 h 14 min (backwards)', '17 மணி 14 நிமி (எதிர்த்திசை)'),
    moons: '28+', gravity: 8.87, tempC: -195, kind: ICE,
    fact: bi('Tilted 98°, so it rolls around the Sun on its side. Each pole gets 42 years of daylight.', '98° சாய்ந்துள்ளதால் பக்கவாட்டில் உருண்டபடி சூரியனைச் சுற்றுகிறது. ஒவ்வொரு துருவத்திலும் 42 ஆண்டுகள் பகல்.'),
  },
  {
    id: 'neptune', name: bi('Neptune', 'நெப்டியூன்'), color: '#4a6fe3', au: 30.07, periodDays: 60_190, radiusKm: 24_622, spin: bi('16 h 6 min', '16 மணி 6 நிமி'),
    moons: '16', gravity: 11.15, tempC: -200, kind: ICE,
    fact: bi('Windiest planet: storms reach about 2,000 km/h. Found in 1846 by mathematics before anyone saw it.', 'மிக வேகமான காற்றுள்ள கோள்: மணிக்குச் சுமார் 2,000 கி.மீ. 1846-இல் கண்ணால் காணும் முன்பே கணிதத்தால் கண்டறியப்பட்டது.'),
  },
]

export const formatPeriod = (days: number) =>
  days < 1000 ? bi(`${Math.round(days)} days`, `${Math.round(days)} நாட்கள்`) : bi(`${(days / 365.25).toFixed(1)} years`, `${(days / 365.25).toFixed(1)} ஆண்டுகள்`)
