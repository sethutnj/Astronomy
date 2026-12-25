import { onPicture, type PlanetName, type Spot } from './sky'

export type SkyTarget = 'moon' | PlanetName

/** The picture of the sky used on the Tonight and Sky calendar pages, and how places in the sky map onto it. */
export const VIEW = [0, 0, 1000, 600] as const
export const HORIZON = 540
/** Picture units for one unit of `onPicture`: the point overhead sits just inside the top edge. */
const SCALE = 252
export const at = (spot: Spot, facing: number): [number, number] | null => {
  const p = onPicture(spot, facing)
  return p && [500 + p[0] * SCALE, HORIZON - p[1] * SCALE]
}
export const inView = (p: [number, number] | null): p is [number, number] => p !== null && p[0] > -30 && p[0] < 1030 && p[1] > -30 && p[1] < HORIZON + 8

/** The compass quarter a direction falls in: 0, 90, 180 or 270. */
export const nearestFacing = (az: number) => (Math.round(az / 90) % 4) * 90
