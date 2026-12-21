import type { Slide } from '../../data/topics'
import { ISSSlide } from './ISS'
import { MissionsSlide } from './Missions'
import { RocketSlide } from './Rocket'

export const explorationSlides: Slide[] = [
  { id: 'missions', title: 'Journey into space', Component: MissionsSlide },
  { id: 'rockets', title: 'Why rockets have stages', Component: RocketSlide },
  { id: 'iss', title: 'Living in orbit', Component: ISSSlide },
]
