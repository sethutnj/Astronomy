import type { Slide } from '../../data/topics'
import { CoverSlide } from './Cover'
import { FallingStarSlide } from './FallingStar'
import { NewYearSlide } from './NewYear'
import { ObservatoriesSlide } from './Observatories'
import { ParipadalSlide } from './Paripadal'
import { PeopleSlide } from './People'
import { SeasonsSlide } from './Seasons'
import { ShadowSlide } from './Shadow'
import { StonesSlide } from './Stones'
import { StorySlide } from './Story'
import { VakyaSlide } from './Vakya'

/**
 * Sources for the facts in this topic:
 * - Purananuru 229: T. V. Venkateswaran & R. C. Kapoor, J. Astron. Hist. Heritage 29(1), 125-142 (2026)
 * - Tamil eclipse methods, 144/720 shadow at Tirvalour: L. Gislen, J. Astron. Hist. Heritage 26(2), 391-399 (2023)
 * - Verses: Tamil Wikisource (Purananuru 229, Paripadal 11)
 * - Paripadal 11 and 17 June 634: L. D. Swamikannu Pillai; the sky shown is our own calculation
 * - Stone alignments: S. M. Menon, M. N. Vahia & K. Rao (Byse, Nilaskal); Kalaiyarkovil site as reported in Dinamalar and Dinakaran, 25 December 2023
 * - Observatories: Indian Institute of Astrophysics; NCRA-TIFR (Ooty)
 */
/** In order of time; the cover (Cover.tsx) links to these by number. */
export const tamilSlides: Slide[] = [
  { id: 'cover', title: 'Tamil Astronomy', Component: CoverSlide },
  { id: 'story', title: 'Four thousand years under one sky', Component: StorySlide },
  { id: 'stones', title: 'Stones that watch the Sun', Component: StonesSlide },
  { id: 'seasons', title: 'Every landscape has its hour', Component: SeasonsSlide },
  { id: 'falling-star', title: 'The night a star fell for a king', Component: FallingStarSlide },
  { id: 'new-year', title: 'Why is Tamil New Year in April?', Component: NewYearSlide },
  { id: 'paripadal', title: 'A river poem that hides a star map', Component: ParipadalSlide },
  { id: 'vakya', title: 'The Moon, in a line of verse', Component: VakyaSlide },
  { id: 'shadow', title: 'A stick, a shadow and where you stand', Component: ShadowSlide },
  { id: 'observatories', title: 'Tamil Nadu’s windows on the sky', Component: ObservatoriesSlide },
  { id: 'people', title: 'From Tamil classrooms to the Moon and the Sun', Component: PeopleSlide },
]
