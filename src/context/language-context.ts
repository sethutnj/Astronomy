import { createContext } from 'react'

export type Lang = 'en' | 'ta'

export type LanguageState = {
  lang: Lang
  setLang: (lang: Lang) => void
  /** Picks the English or Tamil version of a piece of text. */
  t: (en: string, ta: string) => string
}

export const LanguageContext = createContext<LanguageState | null>(null)
