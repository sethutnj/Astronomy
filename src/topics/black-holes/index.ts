import type { Slide } from '../../data/topics'
import { LensingSlide } from './Lensing'
import { SqueezeSlide } from './Squeeze'
import { TransitSlide } from './Transit'

export const blackHolesSlides: Slide[] = [
  { id: 'squeeze', title: 'How to make a black hole', Component: SqueezeSlide },
  { id: 'lensing', title: 'Gravitational lensing', Component: LensingSlide },
  { id: 'transit', title: 'Finding exoplanets', Component: TransitSlide },
]
