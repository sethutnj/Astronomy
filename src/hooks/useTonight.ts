import { useEffect, useMemo, useState } from 'react'
import { tonight } from '../lib/sky'

/** The present moment, kept up to date every minute, and tonight's sky for it. */
export function useTonight() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000)
    return () => clearInterval(id)
  }, [])
  const night = useMemo(() => tonight(now), [now])
  return { now, night }
}
