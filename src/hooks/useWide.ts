import { useSyncExternalStore } from 'react'

const query = window.matchMedia('(min-width: 1024px) and (min-height: 480px)')
const subscribe = (tell: () => void) => {
  query.addEventListener('change', tell)
  return () => query.removeEventListener('change', tell)
}

/** True on laptops, projectors and TVs, where a slide uses the fixed full-screen frame. */
export const useWide = () => useSyncExternalStore(subscribe, () => query.matches)
