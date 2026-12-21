import type { Slide } from '../../data/topics'
import { DayNightSlide } from './DayNight'
import { EclipsesSlide } from './Eclipses'
import { MoonPhasesSlide } from './MoonPhases'
import { SeasonsSlide } from './Seasons'

export const earthMoonSunSlides: Slide[] = [
  { id: 'day-night', title: 'Day and night', Component: DayNightSlide },
  { id: 'seasons', title: 'Seasons', Component: SeasonsSlide },
  { id: 'moon-phases', title: 'Moon phases', Component: MoonPhasesSlide },
  { id: 'eclipses', title: 'Eclipses', Component: EclipsesSlide },
]
