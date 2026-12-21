import type { Slide } from '../../data/topics'
import { CannonballSlide } from './Cannonball'
import { KeplerSlide } from './Kepler'
import { SandboxSlide } from './Sandbox'

export const orbitsSlides: Slide[] = [
  { id: 'cannonball', title: "Newton's cannonball", Component: CannonballSlide },
  { id: 'kepler', title: "Kepler's laws", Component: KeplerSlide },
  { id: 'sandbox', title: 'Orbit sandbox', Component: SandboxSlide },
]
