import { useLang } from '../hooks/useLang'
import { Moon, Sun } from './Icons'

export function RoomToggle({ bright, onToggle, className = '' }: { bright: boolean; onToggle: () => void; className?: string }) {
  const { t } = useLang()
  const label = bright ? t('Dark-room colours', 'இருண்ட அறை நிறங்கள்') : t('Bright-room colours', 'வெளிச்சமான அறை நிறங்கள்')
  return (
    <button type="button" onClick={onToggle} title={`${label} (C)`} aria-label={label} className={`rounded-full p-2 text-dim transition-colors duration-150 ease-snappy hover:bg-space-800 hover:text-star ${className}`}>
      {bright ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </button>
  )
}
