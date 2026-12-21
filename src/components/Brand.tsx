import { Link } from 'react-router-dom'
import { useLang } from '../hooks/useLang'

export const CLUB_NAME = 'Thanjavur Astronomy and Science Club'

/** Club logo with its name, as on thanjavurastroscience.club. */
export function ClubBrand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3 xl:gap-4" aria-label={`${CLUB_NAME} home`}>
      <img src={`${import.meta.env.BASE_URL}tasc-logo.png`} alt="TASC logo" width={120} height={104} className={`w-auto shrink-0 ${compact ? 'h-14' : 'h-20 sm:h-28'}`} />
      <span className={`font-brand leading-snug font-bold text-star ${compact ? 'text-sm xl:text-lg' : 'text-lg sm:text-2xl'}`}>{CLUB_NAME}</span>
    </Link>
  )
}

/** "Developed by - TASC" credit line. TASC opens the thank-you slide with the club's contacts. */
export function DevelopedBy({ className = '' }: { className?: string }) {
  const { t } = useLang()
  return (
    <p className={`font-brand text-sm font-bold text-star sm:text-base ${className}`}>
      Developed by - <Link to="/topic/thank-you/1" title={t('Thank you and club contacts', 'நன்றியும் கழகத் தொடர்புகளும்')} className="relative rounded-sm text-tasc underline-offset-4 after:absolute after:-inset-x-3 after:-inset-y-2.5 hover:underline">TASC</Link>
    </p>
  )
}
