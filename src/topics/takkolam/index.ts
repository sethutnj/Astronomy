import type { Slide } from '../../data/topics'
import { ThreeSlide } from './Three'
import { EclipseSlide, InscriptionSlide, KnowSlide } from './Slides'

/**
 * The Takkolam inscription of a silver vessel given on the day of a solar eclipse. The reading and the closing
 * line are the writer's text. The reign, the donor and the two possible dates (7 June 894, 28 May 895) follow
 * K. V. Subrahmanya Aiyar, Epigraphia Indica 19; how the eclipse looked is our own calculation (see art.ts).
 */
export const takkolamSlides: Slide[] = [
  { id: 'three', title: 'Chola stones that remember eclipses', Component: ThreeSlide },
  { id: 'stone', title: 'What does the inscription say?', Component: InscriptionSlide },
  { id: 'sky', title: 'The Sun they saw that day', Component: EclipseSlide },
  { id: 'know', title: 'One inscription, two possible dates', Component: KnowSlide },
]
