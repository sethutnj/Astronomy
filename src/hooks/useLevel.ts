import { useContext } from 'react'
import { LevelContext } from '../context/level-context'

export function useLevel() {
  const ctx = useContext(LevelContext)
  if (!ctx) throw new Error('useLevel must be used inside <LevelProvider>')
  return ctx
}
