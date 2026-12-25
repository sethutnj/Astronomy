import { Link } from 'react-router-dom'
import { useLang } from '../hooks/useLang'
import { CLUB_NAME } from './Brand'
import { ChevronLeft } from './Icons'
import { LanguageToggle } from './LanguageToggle'
import { RoomToggle } from './RoomToggle'

/** The bar along the top of a page outside the slides: back to the topics, language and room colours. */
export function PageTop({ room }: { room: { bright: boolean; toggle: () => void } }) {
  const { t } = useLang()
  return (
    <header className="flex shrink-0 items-center justify-between gap-4 px-3 py-2.5 sm:px-6">
      <Link to="/" className="flex items-center gap-3 rounded-full pr-3 text-sm text-dim transition-colors duration-150 ease-snappy hover:text-star pointer-coarse:min-h-[44px]" aria-label={`${CLUB_NAME}: ${t('all topics', 'அனைத்துத் தலைப்புகள்')}`}>
        <img src={`${import.meta.env.BASE_URL}tasc-logo.png`} alt="" width={48} height={42} className="h-8 w-auto" />
        <ChevronLeft className="h-4 w-4" />
        {t('Topics', 'தலைப்புகள்')}
      </Link>
      <div className="flex items-center gap-1.5">
        <LanguageToggle />
        <RoomToggle bright={room.bright} onToggle={room.toggle} className="hidden lg:block" />
      </div>
    </header>
  )
}
