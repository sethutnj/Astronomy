import { useLang } from '../../hooks/useLang'
import { useWide } from '../../hooks/useWide'
import { INSTAGRAM, QR_PATH, QR_SIZE } from './qr'

const PHONE = '96008 88370'
/** Plain white kept round the code, in squares, so phones can find its edges. */
const QUIET = 3

function Contact({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <div>
      <dt className="text-base text-star/85">{label}</dt>
      <dd>
        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="font-display text-2xl font-bold whitespace-nowrap sm:text-3xl text-star tabular-nums transition-colors duration-150 hover:text-tasc">{value}</a>
      </dd>
    </div>
  )
}

function QrCode() {
  const { t } = useLang()
  const box = `${-QUIET} ${-QUIET} ${QR_SIZE + QUIET * 2} ${QR_SIZE + QUIET * 2}`
  return (
    <svg viewBox={box} className="w-36 shrink-0 rounded-xl bg-white lg:w-[12.5rem]" shapeRendering="crispEdges" role="img" aria-label={t('QR code for the club’s Instagram page', 'கழகத்தின் Instagram பக்கத்திற்கான QR குறியீடு')}>
      <path d={QR_PATH} fill="#05060f" />
    </svg>
  )
}

/** The last slide: thanks, and how to reach the club. The Earthrise behind it is MoonScene, drawn by the presenter page. */
export function ClosingSlide() {
  const { lang, t } = useLang()
  const wide = useWide()
  const ta = lang === 'ta'
  return (
    <div data-open data-frame={wide ? '' : undefined} className="flex flex-col lg:h-full">
      <div className="flex min-h-0 flex-1 flex-col justify-center lg:justify-start lg:px-10 lg:pt-[3vh]">
        <h1 className={`font-display font-extrabold text-star ${ta ? 'text-6xl leading-[1.15] lg:text-[5.5rem]' : 'text-6xl leading-none tracking-[-0.035em] lg:text-[6rem]'}`}>{t('Thank you', 'நன்றி')}</h1>
        <p className="mt-4 max-w-[34ch] text-2xl leading-snug text-balance text-star/85">{t('Any questions? Come and look at the sky with us.', 'கேள்விகள் உண்டா? எங்களுடன் வானத்தைப் பார்க்க வாருங்கள்.')}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4 lg:mt-auto">
          <QrCode />
          <div>
            <p className="text-lg text-star">{t('Scan to follow the club', 'கழகத்தைப் பின்தொடர ஸ்கேன் செய்யுங்கள்')}</p>
            <dl className="mt-3 grid gap-y-3">
            <Contact label={t('Call the club', 'அழைக்க')} value={PHONE} href={`tel:+91${PHONE.replace(' ', '')}`} />
            <Contact label="Instagram" value="@thanjavurastroclub" href={INSTAGRAM} />
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}
