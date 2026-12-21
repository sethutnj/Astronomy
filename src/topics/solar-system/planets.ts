import type { PlanetId } from '../../components/lowpoly/planets'

/** Approximate planetary data (NASA fact sheets). Moon counts change as new ones are found. */
export type Planet = {
  id: PlanetId
  name: string
  color: string
  /** Semi-major axis in AU */
  au: number
  /** Orbital period in Earth days */
  periodDays: number
  /** Mean radius in km */
  radiusKm: number
  /** Length of a full spin (sidereal rotation) as readable text */
  spin: string
  moons: string
  /** Surface gravity (m/s²); cloud-top gravity for the giants */
  gravity: number
  /** Mean temperature °C */
  tempC: number
  kind: 'Rocky' | 'Gas giant' | 'Ice giant'
  fact: string
  rings?: boolean
}

export const SUN_RADIUS_KM = 695_700

export const PLANETS: Planet[] = [
  {
    id: 'mercury', name: 'Mercury', color: '#b5b0a8', au: 0.387, periodDays: 88, radiusKm: 2440, spin: '58.6 days',
    moons: '0', gravity: 3.7, tempC: 167, kind: 'Rocky',
    fact: 'Smallest planet. No air to hold heat, so it swings from 430 °C by day to −180 °C at night.',
  },
  {
    id: 'venus', name: 'Venus', color: '#e8c27a', au: 0.723, periodDays: 224.7, radiusKm: 6052, spin: '243 days (backwards)',
    moons: '0', gravity: 8.87, tempC: 464, kind: 'Rocky',
    fact: 'Hottest planet: its thick CO₂ atmosphere traps heat. A day on Venus is longer than its year.',
  },
  {
    id: 'earth', name: 'Earth', color: '#4f93d8', au: 1, periodDays: 365.25, radiusKm: 6371, spin: '23 h 56 min',
    moons: '1', gravity: 9.81, tempC: 15, kind: 'Rocky',
    fact: 'The only place we know of with life, and with liquid water on its surface.',
  },
  {
    id: 'mars', name: 'Mars', color: '#d0603b', au: 1.524, periodDays: 687, radiusKm: 3390, spin: '24 h 37 min',
    moons: '2', gravity: 3.71, tempC: -65, kind: 'Rocky',
    fact: 'Home to Olympus Mons, the largest volcano in the Solar System, about 2.5× the height of Everest.',
  },
  {
    id: 'jupiter', name: 'Jupiter', color: '#d9b38c', au: 5.203, periodDays: 4333, radiusKm: 69_911, spin: '9 h 56 min',
    moons: '95+', gravity: 24.79, tempC: -110, kind: 'Gas giant',
    fact: 'More than twice the mass of all other planets combined. Its Great Red Spot is a storm wider than Earth.',
  },
  {
    id: 'saturn', name: 'Saturn', color: '#e3d19a', au: 9.537, periodDays: 10_759, radiusKm: 58_232, spin: '10 h 34 min',
    moons: '270+', gravity: 10.44, tempC: -140, kind: 'Gas giant', rings: true,
    fact: 'Its rings are mostly ice, hundreds of thousands of km wide but often only about 10 m thick.',
  },
  {
    id: 'uranus', name: 'Uranus', color: '#8fd8e0', au: 19.19, periodDays: 30_687, radiusKm: 25_362, spin: '17 h 14 min (backwards)',
    moons: '28+', gravity: 8.87, tempC: -195, kind: 'Ice giant',
    fact: 'Tilted 98°, so it rolls around the Sun on its side. Each pole gets 42 years of daylight.',
  },
  {
    id: 'neptune', name: 'Neptune', color: '#4a6fe3', au: 30.07, periodDays: 60_190, radiusKm: 24_622, spin: '16 h 6 min',
    moons: '16', gravity: 11.15, tempC: -200, kind: 'Ice giant',
    fact: 'Windiest planet: storms reach about 2,000 km/h. Found in 1846 by mathematics before anyone saw it.',
  },
]

export const formatPeriod = (days: number) =>
  days < 1000 ? `${Math.round(days)} days` : `${(days / 365.25).toFixed(1)} years`
