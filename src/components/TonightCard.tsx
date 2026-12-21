import { Link } from 'react-router-dom'
import { useLang } from '../hooks/useLang'
import { useTonight } from '../hooks/useTonight'
import { moonLook } from '../lib/sky'
import { ChevronRight } from './Icons'
import { Stage3D } from './lowpoly/Stage3D'

const MOON_VIEW = [0, 0, 100, 100] as const

/** Tonight's Moon, lit and tilted as it will look from Thanjavur. */
export function MoonNow({ at, className }: { at: number; className: string }) {
  const { t } = useLang()
  return <Stage3D viewBox={MOON_VIEW} className={className} label={t('The Moon as it looks tonight', 'இன்றிரவு நிலா தோன்றும் விதம்')} items={[{ k: 'moon', x: 50, y: 50, r: 45, detail: 3, night: 0.1, ...moonLook(at) }]} />
}

/** A small live button that opens the full sky for the coming night. */
export function TonightCard({ className = '' }: { className?: string }) {
  const { t } = useLang()
  const { night } = useTonight()
  const count = night.planets.length
  return (
    <Link to="/tonight" className={`group flex items-center gap-2.5 rounded-full bg-space-950/90 py-1.5 pr-3.5 pl-2 transition-[background-color,scale] duration-150 ease-snappy hover:bg-space-800 active:scale-[0.98] ${className}`}>
      <MoonNow at={night.sunset + 90 * 60_000} className="w-8 shrink-0" />
      <span className="leading-tight">
        <span className="block font-display text-sm font-bold text-star">{t('Tonight’s sky', 'இன்றைய இரவு வானம்')}</span>
        <span className="block text-xs text-[#c9cce0]">{count === 0 ? t('Moon and stars', 'நிலாவும் விண்மீன்களும்') : t(`${count} ${count === 1 ? 'planet' : 'planets'} to see`, `${count} ${count === 1 ? 'கோள்' : 'கோள்கள்'} தெரியும்`)}</span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0 text-tasc transition-transform duration-150 ease-snappy group-hover:translate-x-0.5" />
    </Link>
  )
}
