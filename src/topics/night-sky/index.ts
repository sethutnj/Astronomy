import type { Slide } from '../../data/topics'
import { CelestialSphereSlide } from './CelestialSphere'
import { ConstellationsSlide } from './Constellations'
import { StarTrailsSlide } from './StarTrails'

export const nightSkySlides: Slide[] = [
  { id: 'star-trails', title: 'Why the sky turns', Component: StarTrailsSlide },
  { id: 'celestial-sphere', title: 'The celestial sphere', Component: CelestialSphereSlide },
  { id: 'constellations', title: 'Constellations', Component: ConstellationsSlide },
]
