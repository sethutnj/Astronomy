import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { LevelContext, type Level } from './level-context'

const STORAGE_KEY = 'astro.level'

function readStored(): Level {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'advanced' ? 'advanced' : 'basic'
  } catch {
    return 'basic'
  }
}

export function LevelProvider({ children }: { children: ReactNode }) {
  const [level, setLevelState] = useState<Level>(readStored)

  const setLevel = useCallback((next: Level) => {
    setLevelState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage unavailable: keep in memory only */
    }
  }, [])

  const toggle = useCallback(() => {
    setLevel(level === 'basic' ? 'advanced' : 'basic')
  }, [level, setLevel])

  const value = useMemo(() => ({ level, setLevel, toggle }), [level, setLevel, toggle])
  return <LevelContext.Provider value={value}>{children}</LevelContext.Provider>
}
