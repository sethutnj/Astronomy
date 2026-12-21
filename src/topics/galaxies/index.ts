import type { Slide } from '../../data/topics'
import { CollisionSlide } from './Collision'
import { MilkyWaySlide } from './MilkyWay'
import { TuningForkSlide } from './TuningFork'

export const galaxiesSlides: Slide[] = [
  { id: 'milky-way', title: 'The Milky Way', Component: MilkyWaySlide },
  { id: 'tuning-fork', title: 'Galaxy shapes', Component: TuningForkSlide },
  { id: 'collision', title: 'Colliding galaxies', Component: CollisionSlide },
]
