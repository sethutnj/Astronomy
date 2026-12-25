import { Link } from 'react-router-dom'
import { countdown, daysTo, nextEvent } from '../data/skyEvents'
import { useLang } from '../hooks/useLang'
import { useNow } from '../hooks/useNow'
import { ChevronRight } from './Icons'

/** A small live button naming the next sky event, which opens the calendar. */
export function EventCard() {
  const { t } = useLang()
  const now = useNow()
  const next = nextEvent(now)
  return (
    <Link to="/calendar" className="group flex items-center gap-2.5 rounded-full border border-space-700 bg-space-900 py-1.5 pr-3.5 pl-4 transition-[background-color,scale] duration-150 ease-snappy hover:bg-space-800 active:scale-[0.98]">
      <span className="leading-tight">
        <span className="block font-display text-sm font-bold text-star">{next ? t(...next.title) : t('Sky calendar', 'வான நாட்காட்டி')}</span>
        {next && <span className="block text-xs text-sun">{t(...countdown(daysTo(next, now)))}</span>}
      </span>
      <ChevronRight className="h-4 w-4 shrink-0 text-tasc transition-transform duration-150 ease-snappy group-hover:translate-x-0.5" />
    </Link>
  )
}
