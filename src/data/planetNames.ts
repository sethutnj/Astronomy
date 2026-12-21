import type { PlanetName } from '../lib/sky'

export const PLANET_NAMES: Record<PlanetName, readonly [en: string, ta: string]> = {
  mercury: ['Mercury', 'புதன்'],
  venus: ['Venus', 'வெள்ளி'],
  mars: ['Mars', 'செவ்வாய்'],
  jupiter: ['Jupiter', 'வியாழன்'],
  saturn: ['Saturn', 'சனி'],
}
