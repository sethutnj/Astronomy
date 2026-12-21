import type { Slide } from '../../data/topics'
import { HRDiagramSlide } from './HRDiagram'
import { LifeCycleSlide } from './LifeCycle'
import { StarColourSlide } from './StarColour'

export const starsSlides: Slide[] = [
  { id: 'colour', title: 'Star colour and temperature', Component: StarColourSlide },
  { id: 'life-cycle', title: 'The life of a star', Component: LifeCycleSlide },
  { id: 'hr-diagram', title: 'The HR diagram', Component: HRDiagramSlide },
]
