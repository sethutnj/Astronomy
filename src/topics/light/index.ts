import type { Slide } from '../../data/topics'
import { HowBigSlide } from './HowBig'
import { DopplerSlide } from './Doppler'
import { SpectralLinesSlide } from './SpectralLines'
import { SpectrumSlide } from './Spectrum'
import { TelescopesSlide } from './Telescopes'

export const lightSlides: Slide[] = [
  { id: 'how-big', title: 'Space is really big', Component: HowBigSlide },
  { id: 'spectrum', title: 'The electromagnetic spectrum', Component: SpectrumSlide },
  { id: 'spectral-lines', title: 'Spectral lines', Component: SpectralLinesSlide },
  { id: 'doppler', title: 'Doppler shift and redshift', Component: DopplerSlide },
  { id: 'telescopes', title: 'Telescopes', Component: TelescopesSlide },
]
