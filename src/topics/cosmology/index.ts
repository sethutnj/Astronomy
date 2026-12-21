import type { Slide } from '../../data/topics'
import { DarkMatterSlide } from './DarkMatter'
import { HubbleSlide } from './Hubble'
import { TimelineSlide } from './Timeline'

export const cosmologySlides: Slide[] = [
  { id: 'timeline', title: 'The story of the Universe', Component: TimelineSlide },
  { id: 'hubble', title: 'The expanding Universe', Component: HubbleSlide },
  { id: 'dark-matter', title: 'Dark matter and dark energy', Component: DarkMatterSlide },
]
