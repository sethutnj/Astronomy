import type { Slide } from '../../data/topics'
import { HistorySlide, InsideSlide, LightSlide, NearUsSlide, ViewSlide } from './Slides'

/** Everything about one thing: the telescope. History dates follow NASA and the usual histories; the places are those in ../tamil/sites. */
export const telescopeSlides: Slide[] = [
  { id: 'light', title: 'What does a telescope do?', Component: LightSlide },
  { id: 'history', title: 'Four hundred years of looking', Component: HistorySlide },
  { id: 'inside', title: 'A lens or a mirror?', Component: InsideSlide },
  { id: 'view', title: 'What will you see?', Component: ViewSlide },
  { id: 'near-us', title: 'Great telescopes near us', Component: NearUsSlide },
]
