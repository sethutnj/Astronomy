/**
 * Shared motion values (Emil Kowalski's curves). Use these instead of typing new
 * curves; the same curve is the `ease-snappy` Tailwind utility (index.css).
 */

/** Strong ease-out for anything entering, leaving or responding. */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const

/** Gentle spring for rare, celebratory moments (the quiz score). */
export const SPRING_SOFT = { type: 'spring', duration: 0.5, bounce: 0.2 } as const
