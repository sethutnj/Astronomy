import { createContext } from 'react'

export type Level = 'basic' | 'advanced'

export type LevelState = {
  level: Level
  setLevel: (level: Level) => void
  toggle: () => void
}

export const LevelContext = createContext<LevelState | null>(null)
