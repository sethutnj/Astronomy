import { createContext } from 'react'

/**
 * Set inside the fixed slide frame, where panels are plain sections of one side panel. `stage` is the
 * box round the picture (null until it is on the page); extra notes open over it.
 */
export const Frame = createContext<{ stage: HTMLElement | null } | null>(null)
