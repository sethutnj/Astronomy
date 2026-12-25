import type { Slide } from '../../data/topics'
import { KnowSlide, SkySlide, StoneSlide } from './Slides'

/**
 * The stones near Kalaiyarkovil and the December solstice sunrise. The site name and the second slide's title are
 * the writer's; the layout and observations are as the study team reported them in Dinamalar and Dinakaran,
 * 25 December 2023; sunrise directions are our own calculation.
 */
export const solsticeSlides: Slide[] = [
  { id: 'stone', title: 'Three stones around one', Component: StoneSlide },
  { id: 'sky', title: 'The last day of the Sun’s journey south', Component: SkySlide },
  { id: 'know', title: 'The directions fit. The age is open.', Component: KnowSlide },
]
