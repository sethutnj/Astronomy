import { useMemo } from 'react'
import { tonight } from '../lib/sky'
import { useNow } from './useNow'

/** The present moment, kept up to date every minute, and tonight's sky for it. */
export function useTonight() {
  const now = useNow()
  const night = useMemo(() => tonight(now), [now])
  return { now, night }
}
