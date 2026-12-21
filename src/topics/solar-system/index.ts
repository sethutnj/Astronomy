import type { Slide } from '../../data/topics'
import { OrrerySlide } from './Orrery'
import { ScaleSlide } from './Scale'
import { WeightSlide } from './Weight'

export const solarSystemSlides: Slide[] = [
  { id: 'orrery', title: 'The Solar System in 3D', Component: OrrerySlide },
  { id: 'scale', title: 'True scale', Component: ScaleSlide },
  { id: 'weight', title: 'Your weight on other worlds', Component: WeightSlide },
]
