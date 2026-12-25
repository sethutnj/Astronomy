import type { Bi } from '../topics/tamil/lib'

/** A text in English and Tamil, for data outside components. Show it with `t(...text)`. */
export const bi = (en: string, ta: string): Bi => [en, ta]
