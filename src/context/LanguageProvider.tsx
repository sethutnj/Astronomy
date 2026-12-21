import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { LanguageContext, type Lang } from './language-context'

const STORAGE_KEY = 'astro.lang'

function readStored(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'ta' ? 'ta' : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStored)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage unavailable: keep in memory only */
    }
  }, [])

  // Lets the browser pick Tamil fonts and line breaking.
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const t = useCallback((en: string, ta: string) => (lang === 'ta' ? ta : en), [lang])
  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
